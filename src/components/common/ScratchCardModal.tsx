"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  const [isScratching, setIsScratching] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [showCopiedMessage, setShowCopiedMessage] = useState(false);
  const [hasAlreadyScratched, setHasAlreadyScratched] = useState(false);
  const [previousResult, setPreviousResult] = useState<{ won: boolean; code: string } | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [scratchPercentage, setScratchPercentage] = useState(0);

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
      } else if (canvasRef.current) {
        // First time user - initialize scratch card
        initializeScratchCard();
        // Determine if user wins (30% chance)
        const wins = Math.random() < 0.3;
        setHasWon(wins);
        if (wins) {
          setCouponCode("WEBLAUNCH5");
        }
      }
    }
  }, [isOpen]);

  const initializeScratchCard = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    canvas.width = 300;
    canvas.height = 200;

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
    ctx.font = "bold 28px Arial";
    ctx.textAlign = "center";
    ctx.shadowColor = "rgba(0,0,0,0.3)";
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;
    ctx.fillText("🎯 Scratch Here! 🎯", canvas.width / 2, canvas.height / 2 - 10);
    
    ctx.font = "18px Arial";
    ctx.fillText("Win up to 5% OFF!", canvas.width / 2, canvas.height / 2 + 25);
    
    // Reset shadow
    ctx.shadowColor = "transparent";
  };

  const handleScratch = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || isScratched || hasAlreadyScratched) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    setIsScratching(true);

    const rect = canvas.getBoundingClientRect();
    let clientX: number, clientY: number;

    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    // Scratch effect with better visual feedback
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 25, 0, 2 * Math.PI);
    ctx.fill();
    
    // Add sparkle effect for scratching
    if (Math.random() < 0.3) {
      const sparkleCanvas = document.createElement('div');
      sparkleCanvas.innerHTML = '✨';
      sparkleCanvas.style.position = 'absolute';
      sparkleCanvas.style.left = `${rect.left + x}px`;
      sparkleCanvas.style.top = `${rect.top + y}px`;
      sparkleCanvas.style.pointerEvents = 'none';
      sparkleCanvas.style.fontSize = '20px';
      sparkleCanvas.style.zIndex = '1000';
      document.body.appendChild(sparkleCanvas);
      
      setTimeout(() => {
        document.body.removeChild(sparkleCanvas);
      }, 1000);
    }

    // Check scratch percentage
    checkScratchPercentage();
  };

  const handleScratchMove = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isScratching) return;
    handleScratch(e);
  };

  const handleScratchEnd = () => {
    setIsScratching(false);
  };

  const checkScratchPercentage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparentPixels = 0;

    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] === 0) {
        transparentPixels++;
      }
    }

    const percentage = (transparentPixels / (canvas.width * canvas.height)) * 100;
    setScratchPercentage(percentage);

    if (percentage > 40) {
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
    }
  };

  const createConfettiEffect = () => {
    const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FCEA2B'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
      setTimeout(() => {
        const confetti = document.createElement('div');
        confetti.innerHTML = ['🎉', '🎊', '✨', '🎈', '🎁'][Math.floor(Math.random() * 5)];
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
      setIsScratching(false);
      setScratchPercentage(0);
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
                      <div className="text-4xl">🎉</div>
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
                      <div className="text-4xl">😔</div>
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
                <canvas
                  ref={canvasRef}
                  onMouseDown={handleScratch}
                  onMouseMove={handleScratchMove}
                  onMouseUp={handleScratchEnd}
                  onMouseLeave={handleScratchEnd}
                  onTouchStart={handleScratch}
                  onTouchMove={handleScratchMove}
                  onTouchEnd={handleScratchEnd}
                  className="cursor-pointer touch-none rounded-lg"
                  style={{
                    background: hasWon 
                      ? 'linear-gradient(135deg, #FFD700, #FFA500)' 
                      : 'linear-gradient(135deg, #E5E5E5, #CCCCCC)',
                  }}
                />
                
                {/* Prize reveal content */}
                <div className="absolute inset-4 flex flex-col items-center justify-center pointer-events-none">
                  <AnimatePresence>
                    {isScratched && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className="text-center"
                      >
                        {hasWon ? (
                          <div className="space-y-2">
                            <div className="text-4xl">🎉</div>
                            <h3 className={cn(integralCF.className, "text-xl font-bold text-green-700")}>
                              Congratulations!
                            </h3>
                            <p className={cn(satoshi.className, "text-green-600 font-semibold")}>
                              You won 5% OFF!
                            </p>
                            <div className="bg-green-100 p-2 rounded-md border-2 border-green-300">
                              <p className={cn(satoshi.className, "text-xs text-green-700 font-bold")}>
                                Use code: {couponCode}
                              </p>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <div className="text-4xl">😔</div>
                            <h3 className={cn(integralCF.className, "text-lg font-bold text-gray-600")}>
                              Better luck next time!
                            </h3>
                            <p className={cn(satoshi.className, "text-gray-500")}>
                              Keep shopping for more chances to win!
                            </p>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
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
                      ✅ Copied to Clipboard!
                    </>
                  ) : (
                    <>
                      📋 Copy Coupon Code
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
                💡 Tip: Use your finger or mouse to scratch the surface above
              </p>
            </div>
          )}

          {hasAlreadyScratched && (
            <div className="text-center">
              <p className={cn(satoshi.className, "text-xs text-theme-heading opacity-70")}>
                ⚠️ You can only scratch once per browser. Clear your browser data to try again.
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ScratchCardModal;
