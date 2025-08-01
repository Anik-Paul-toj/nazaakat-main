"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScratchCard from 'react-scratchcard-v4';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { integralCF, satoshi } from "@/styles/fonts";

interface ScratchCardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ScratchCardModal: React.FC<ScratchCardModalProps> = ({ isOpen, onClose }) => {
  const [isScratched, setIsScratched] = useState(false);
  const [hasWon, setHasWon] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [showCopiedMessage, setShowCopiedMessage] = useState(false);
  const [hasAlreadyScratched, setHasAlreadyScratched] = useState(false);
  const [previousResult, setPreviousResult] = useState<{ won: boolean; code: string } | null>(null);
  const scratchRef = useRef<any>(null);

  // Initialize the scratch card when modal opens
  useEffect(() => {
    if (isOpen) {
      // Check if user has already scratched
      const scratchData = localStorage.getItem('scratch_card_result');
      
      if (scratchData) {
        // User has already scratched - show previous result
        const result = JSON.parse(scratchData);
        setHasAlreadyScratched(true);
        setPreviousResult(result);
        setHasWon(result.won);
        setCouponCode(result.code);
        setIsScratched(true);
      } else {
        // First time user - determine if user wins (30% chance)
        const wins = Math.random() < 0.3;
        setHasWon(wins);
        if (wins) {
          setCouponCode("WEBLAUNCH5");
        }
      }
    }
  }, [isOpen]);

  // Handle when scratch card is completed
  const handleScratchComplete = () => {
    setIsScratched(true);
    
    // Save result to localStorage so user can't scratch again
    const result = {
      won: hasWon,
      code: hasWon ? couponCode : "",
      scratchedAt: new Date().toISOString()
    };
    localStorage.setItem('scratch_card_result', JSON.stringify(result));
    
    // Add confetti effect if user won
    if (hasWon) {
      createConfettiEffect();
    }
  };

  // Create a canvas-based scratch surface image
  const createScratchSurfaceImage = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 320;
    canvas.height = 200;
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return '';
    
    // Clear canvas first
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Create gradient scratch surface
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, "#D4AF37");
    gradient.addColorStop(0.5, "#FFD700");
    gradient.addColorStop(1, "#B8860B");
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add metallic texture effect
    ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
    for (let i = 0; i < 100; i++) {
      ctx.fillRect(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        1,
        1
      );
    }

    // Add "Scratch Here" text with better styling
    ctx.fillStyle = "#8B4513";
    ctx.font = "bold 28px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0,0,0,0.5)";
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;
    ctx.shadowBlur = 3;
    ctx.fillText("Scratch Here!", canvas.width / 2, canvas.height / 2 - 15);
    
    // Reset shadow for second text
    ctx.shadowColor = "rgba(0,0,0,0.3)";
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;
    ctx.shadowBlur = 2;
    ctx.font = "bold 18px Arial, sans-serif";
    ctx.fillText("Win up to 5% OFF!", canvas.width / 2, canvas.height / 2 + 20);
    
    return canvas.toDataURL();
  };

  const createConfettiEffect = () => {
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
      setTimeout(() => {
        const confetti = document.createElement('div');
        confetti.innerHTML = ['🎉', '🎊', '✨'][Math.floor(Math.random() * 3)];
        confetti.style.position = 'fixed';
        confetti.style.left = `${Math.random() * window.innerWidth}px`;
        confetti.style.top = '-50px';
        confetti.style.fontSize = `${Math.random() * 20 + 15}px`;
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '10000';
        confetti.style.transition = 'all 3s ease-out';
        
        document.body.appendChild(confetti);
        
        // Animate falling
        setTimeout(() => {
          confetti.style.top = `${window.innerHeight + 50}px`;
          confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        }, 100);
        
        // Remove after animation
        setTimeout(() => {
          if (document.body.contains(confetti)) {
            document.body.removeChild(confetti);
          }
        }, 3500);
      }, i * 100);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(couponCode);
      setShowCopiedMessage(true);
      
      // Hide copied message after 2 seconds
      setTimeout(() => setShowCopiedMessage(false), 2000);
    } catch (err) {
      console.error('Failed to copy coupon code:', err);
    }
  };

  const handleClose = () => {
    // Don't reset states if user has already scratched
    if (!hasAlreadyScratched) {
      setIsScratched(false);
      setHasWon(false);
      setCouponCode("");
    }
    setShowCopiedMessage(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md mx-auto bg-gradient-to-br from-theme-primary-light to-theme-primary-dark border-theme-primary-dark">
        <DialogHeader>
          <DialogTitle className={cn(integralCF.className, "text-2xl text-theme-heading text-center")}>
            {hasAlreadyScratched ? "Your Scratch Result" : "Lucky Scratch Card!"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="text-center">
            <p className={cn(satoshi.className, "text-theme-heading mb-4")}>
              {hasAlreadyScratched 
                ? "You've already tried your luck! Here's your result:" 
                : "Scratch the card below to see if you win a special discount!"
              }
            </p>
          </div>

          <div className="relative flex justify-center">
            {hasAlreadyScratched ? (
              // Show result directly for users who already scratched
              <div className="relative bg-white p-8 rounded-lg shadow-lg w-[300px] h-[200px] flex flex-col items-center justify-center"
                   style={{
                     background: hasWon 
                       ? 'linear-gradient(135deg, #FFD700, #FFA500)' 
                       : 'linear-gradient(135deg, #E5E5E5, #CCCCCC)',
                   }}>
                <div className="text-center">
                  {hasWon ? (
                    <div className="space-y-2">
                      <h3 className={cn(integralCF.className, "text-xl font-bold text-green-700")}>
                        You Won!
                      </h3>
                      <p className={cn(satoshi.className, "text-green-600 font-semibold")}>
                        5% OFF Coupon
                      </p>
                      <div className="bg-green-100 p-2 rounded-md border-2 border-green-300">
                        <p className={cn(satoshi.className, "text-xs text-green-700 font-bold")}>
                          Code: {couponCode}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <h3 className={cn(integralCF.className, "text-lg font-bold text-gray-600")}>
                        Better luck next time!
                      </h3>
                      <p className={cn(satoshi.className, "text-gray-500")}>
                        Thanks for playing!
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              // Show scratch card for new users
              <div className="relative bg-white p-4 rounded-lg shadow-lg">
                <ScratchCard
                  width={320}
                  height={200}
                  image={createScratchSurfaceImage()}
                  finishPercent={70}
                  onComplete={handleScratchComplete}
                >
                  <div style={{
                    width: '100%',
                    height: '100%',
                    background: hasWon 
                      ? 'linear-gradient(135deg, #FFD700, #FFA500)' 
                      : 'linear-gradient(135deg, #E5E5E5, #CCCCCC)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '8px'
                  }}>
                    {hasWon ? (
                      <div style={{ textAlign: 'center' }}>
                        <h3 style={{ 
                          fontSize: '20px', 
                          fontWeight: 'bold', 
                          color: '#15803d',
                          margin: '0 0 8px 0'
                        }}>
                          Congratulations!
                        </h3>
                        <p style={{ 
                          fontSize: '16px', 
                          fontWeight: '600', 
                          color: '#16a34a',
                          margin: '0 0 12px 0'
                        }}>
                          You won 5% OFF!
                        </p>
                        <div style={{
                          backgroundColor: '#dcfce7',
                          padding: '8px',
                          borderRadius: '6px',
                          border: '2px solid #16a34a'
                        }}>
                          <p style={{ 
                            fontSize: '12px', 
                            fontWeight: 'bold', 
                            color: '#15803d',
                            margin: 0
                          }}>
                            Use code: {couponCode}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div style={{ textAlign: 'center' }}>
                        <h3 style={{ 
                          fontSize: '18px', 
                          fontWeight: 'bold', 
                          color: '#6b7280',
                          margin: '0 0 8px 0'
                        }}>
                          Better luck next time!
                        </h3>
                        <p style={{ 
                          fontSize: '14px', 
                          color: '#6b7280',
                          margin: 0
                        }}>
                          Keep shopping for more chances to win!
                        </p>
                      </div>
                    )}
                  </div>
                </ScratchCard>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex flex-col gap-3">
            {isScratched && hasWon && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                <Button
                  onClick={copyToClipboard}
                  className="w-full bg-green-600 hover:bg-green-700 text-white relative"
                  disabled={showCopiedMessage}
                >
                  {showCopiedMessage ? (
                    <>
                      Copied to Clipboard!
                    </>
                  ) : (
                    <>
                      Copy Coupon Code
                    </>
                  )}
                </Button>
                <div className={cn(satoshi.className, "text-xs text-center text-theme-heading opacity-80")}>
                  * Use code <strong>WEBLAUNCH5</strong> at checkout for 5% off on your next purchase!
                </div>
              </motion.div>
            )}

            <Button
              onClick={handleClose}
              variant="outline"
              className="w-full border-theme-heading text-theme-heading hover:bg-theme-heading hover:text-white"
            >
              {isScratched ? "Close" : "Maybe Later"}
            </Button>
          </div>

          {!isScratched && !hasAlreadyScratched && (
            <div className="text-center">
              <p className={cn(satoshi.className, "text-xs text-theme-heading opacity-70")}>
                Tip: Use your finger or mouse to scratch the surface above
              </p>
            </div>
          )}

          {hasAlreadyScratched && (
            <div className="text-center">
              <p className={cn(satoshi.className, "text-xs text-theme-heading opacity-70")}>
                You can only scratch once per browser. Clear your browser data to try again.
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ScratchCardModal;
