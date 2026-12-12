import { useEffect, useRef, useState } from "react";
import { SpinningLogo } from "./spinningLogo";
import { Modal } from "./modal";
import { PayPalDonateButton, StripeDonateButton } from "./donationButtons";

type DonationModalProps = {
  exitModal: () => void;
  onDownload?: () => void;
};

const donationAmounts = [5, 10, 20] as const;
type DonationAmount = (typeof donationAmounts)[number] | "custom";

export const DonationModal = ({ exitModal, onDownload }: DonationModalProps) => {
  const [secondsRemaining, setSecondsRemaining] = useState(4);
  const [selectedAmount, setSelectedAmount] = useState<DonationAmount>(10);
  const downloadStartedRef = useRef(false);
  const [downloadStarted, setDownloadStarted] = useState(false);

  const startDownload = () => {
    if (!onDownload || downloadStartedRef.current) return;
    downloadStartedRef.current = true;
    setDownloadStarted(true);
    onDownload();
  };

  useEffect(() => {
    if (!onDownload || downloadStarted) {
      return;
    }

    if (secondsRemaining === 0) {
      startDownload();
      return;
    }

    const timeout = window.setTimeout(
      () => setSecondsRemaining((seconds) => seconds - 1),
      1000
    );

    return () => window.clearTimeout(timeout);
  }, [onDownload, secondsRemaining, downloadStarted]);

  const amount = selectedAmount === "custom" ? 0 : selectedAmount;
  const stripeAmount = selectedAmount === "custom" ? undefined : selectedAmount;

  return (
    <Modal exitModal={exitModal}>
      <div className="flex w-full flex-row">
        <SpinningLogo
          className="m-auto h-8 w-8"
          initialSpinHoldDuration={2.5}
        />
      </div>

      {onDownload ? (
        <>
          <div className="m-2 text-xl font-semibold">Thanks for downloading Fan Control!</div>

          <div className="mb-4 text-center">
            {secondsRemaining > 0 && !downloadStarted ? (
              <>
                Download will start in <span className="font-bold">{secondsRemaining}</span>.
                <button
                  type="button"
                  onClick={startDownload}
                  className="ml-2 cursor-pointer text-sm text-body-500 underline hover:text-primary-500"
                >
                  Download now
                </button>
              </>
            ) : (
              "Your download is starting..."
            )}
          </div>
        </>
      ) : (
        <div className="m-2 text-xl font-semibold">Enjoying Fan Control?</div>
      )}

      <div className="mb-2 text-center">
        Help Rémi keep improving and maintaining Fan Control.
      </div>
      <div className="mb-4 flex flex-wrap justify-center gap-2" role="radiogroup" aria-label="Donation amount">
        {donationAmounts.map((donationAmount) => (
          <button
            key={donationAmount}
            type="button"
            role="radio"
            aria-checked={selectedAmount === donationAmount}
            onClick={() => setSelectedAmount(donationAmount)}
            className={`cursor-pointer rounded-full border-2 px-4 py-2 font-semibold transition-colors ${
              selectedAmount === donationAmount
                ? "border-primary-600 bg-primary-600 text-white"
                : "border-body-300 hover:border-primary-500 hover:text-primary-500 dark:border-body-600 dark:hover:border-primary-400"
            }`}
          >
            ${donationAmount}
          </button>
        ))}
        <button
          type="button"
          role="radio"
          aria-checked={selectedAmount === "custom"}
          onClick={() => setSelectedAmount("custom")}
          className={`cursor-pointer rounded-full border-2 px-4 py-2 font-semibold transition-colors ${
            selectedAmount === "custom"
              ? "border-primary-600 bg-primary-600 text-white"
              : "border-body-300 hover:border-primary-500 hover:text-primary-500 dark:border-body-600 dark:hover:border-primary-400"
          }`}
        >
          Custom
        </button>
      </div>
      <div className="flex w-full flex-wrap justify-center gap-4">
        <PayPalDonateButton amount={amount} />
        <StripeDonateButton amount={stripeAmount} />
      </div>
    </Modal>
  );
};
