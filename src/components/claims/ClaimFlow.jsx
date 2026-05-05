import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Loader2 } from "lucide-react";
import { useItems } from "@/contexts/ItemsContext";
import { useApp } from "@/contexts/AppContext";
import { toast } from "sonner";

export default function ClaimFlow({ item, isOpen, onClose }) {
  const { submitClaim } = useItems();
  const { currentUser } = useApp();
  const [step, setStep] = useState("confirm"); // confirm -> verify -> success
  const [description, setDescription] = useState("");
  const [lastSeen, setLastSeen] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleConfirm = () => setStep("verify");

  const handleSubmit = async () => {
    if (!description.trim() || description.length < 10) {
      toast.error("Please provide a description of at least 10 characters.");
      return;
    }
    if (!lastSeen.trim()) {
      toast.error("Please tell us where you last saw this item.");
      return;
    }

    if (!currentUser) {
      toast.error("You must be logged in to claim an item.");
      return;
    }

    setIsSubmitting(true);
    
    await submitClaim(item.id, currentUser.id, { description, lastSeen });
    
    setIsSubmitting(false);
    setStep("success");

    // Auto close after showing success
    setTimeout(() => {
      onClose();
      setStep("confirm");
      setDescription("");
      setLastSeen("");
    }, 2000);
  };

  const handleCancel = () => {
    onClose();
    setStep("confirm");
    setDescription("");
    setLastSeen("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleCancel}
          />

          {/* Modal */}
          <motion.div
            className="relative bg-white rounded-[20px] w-full max-w-[480px] p-6 z-10"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <button
              onClick={handleCancel}
              className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-[#777777] hover:text-orange-primary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <AnimatePresence mode="wait">
              {step === "confirm" && (
                <motion.div
                  key="confirm"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-lg font-bold text-[#222222]">Claim This Item</h3>
                  <p className="mt-2 text-sm text-[#555555]">
                    Are you sure this item belongs to you? You will need to verify ownership.
                  </p>
                  <div className="mt-3 p-3 bg-cream-bg rounded-xl flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 rounded-lg object-cover"
                    />
                    <div>
                      <p className="font-semibold text-[#222222]">{item.name}</p>
                      <p className="text-xs text-[#777777]">{item.location}</p>
                    </div>
                  </div>
                  <div className="mt-5 flex gap-3">
                    <button
                      onClick={handleConfirm}
                      className="flex-1 py-3 rounded-xl text-sm font-semibold uppercase bg-orange-primary text-white hover:bg-orange-hover transition-all"
                    >
                      Yes, Claim It
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex-1 py-3 rounded-xl text-sm font-semibold uppercase border-2 border-[#E0D5C7] text-[#777777] hover:border-orange-primary hover:text-orange-primary transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </motion.div>
              )}

              {step === "verify" && (
                <motion.div
                  key="verify"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-lg font-bold text-[#222222]">Verify Ownership</h3>
                  <p className="mt-2 text-sm text-[#555555]">
                    Please provide details to prove this item is yours.
                  </p>

                  <div className="mt-4 space-y-4">
                    <div>
                      <label className="text-sm font-semibold text-[#222222]">
                        Describe a unique feature or detail <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="e.g., The wallet has a scratch on the back corner and my driver's license inside..."
                        rows={3}
                        className="mt-1.5 w-full px-4 py-3 border border-[#E0D5C7] rounded-[10px] text-sm text-[#222222] placeholder:text-[#999999] focus:outline-none focus:border-orange-primary focus:ring-[3px] focus:ring-orange-primary/15 resize-none transition-all"
                      />
                      <p className="mt-1 text-[11px] text-[#999999]">
                        Minimum 10 characters · {description.length} characters
                      </p>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-[#222222]">
                        Where did you last see this item? <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={lastSeen}
                        onChange={(e) => setLastSeen(e.target.value)}
                        placeholder="e.g., Student Center, 2nd floor"
                        className="mt-1.5 w-full px-4 py-3 border border-[#E0D5C7] rounded-[10px] text-sm text-[#222222] placeholder:text-[#999999] focus:outline-none focus:border-orange-primary focus:ring-[3px] focus:ring-orange-primary/15 transition-all"
                      />
                    </div>
                  </div>

                  <div className="mt-5 flex gap-3">
                    <button
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="flex-1 py-3 rounded-xl text-sm font-semibold uppercase bg-orange-primary text-white hover:bg-orange-hover transition-all disabled:opacity-70 flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        "Submit Claim"
                      )}
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex-1 py-3 rounded-xl text-sm font-semibold uppercase border-2 border-[#E0D5C7] text-[#777777] hover:border-orange-primary hover:text-orange-primary transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </motion.div>
              )}

              {step === "success" && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-center py-6"
                >
                  <div className="w-16 h-16 bg-status-found rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#222222]">Claim Submitted!</h3>
                  <p className="mt-2 text-sm text-[#555555]">
                    An admin will review your request. You'll be notified once it's approved.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
