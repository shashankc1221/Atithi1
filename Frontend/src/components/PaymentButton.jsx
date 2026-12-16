import { useState } from "react";

import {
  Loader2,
  ShieldCheck,
} from "lucide-react";

import {
  createPaymentOrder,
  verifyPayment,
} from "../services/paymentApi.js";

import {
  loadRazorpay,
} from "../utils/loadRazorpay.js";

function PaymentButton({
  booking,
  onSuccess,
  onError,
}) {
  const [loading, setLoading] =
    useState(false);

  const handlePayment =
    async () => {
      try {
        setLoading(true);

        const razorpayLoaded =
          await loadRazorpay();

        if (!razorpayLoaded) {
          throw new Error(
            "Razorpay Checkout failed to load"
          );
        }

        /*
         * Step 1:
         * Ask backend to create Razorpay order.
         */

        const orderResponse =
          await createPaymentOrder(
            booking._id
          );

        const {
          order,
          key,
        } =
          orderResponse;

        /*
         * Step 2:
         * Open Razorpay Checkout.
         */

        const options = {
          key,

          amount:
            order.amount,

          currency:
            order.currency,

          name: "Atithi",

          description:
            `Booking for ${booking.homestayId?.name}`,

          order_id:
            order.id,

          prefill: {
            name:
              booking.travelerId?.name ||
              "",

            email:
              booking.travelerId?.email ||
              "",

            contact:
              booking.travelerId?.phone ||
              "",
          },

          theme: {
            color: "#059669",
          },

          modal: {
            confirm_close: true,
            escape: true,
            backdropclose: false,
          },

          handler:
            async function (
              response
            ) {
              try {
                /*
                 * Step 3:
                 * Send payment response
                 * to backend.
                 */

                const verificationResponse =
                  await verifyPayment({
                    bookingId:
                      booking._id,

                    razorpayPaymentId:
                      response.razorpay_payment_id,

                    razorpayOrderId:
                      response.razorpay_order_id,

                    razorpaySignature:
                      response.razorpay_signature,
                  });

                /*
                 * Step 4:
                 * Backend verifies signature
                 * and confirms booking.
                 */

                if (
                  verificationResponse.success
                ) {
                  onSuccess?.(
                    verificationResponse.booking
                  );
                }
              } catch (error) {
                console.error(
                  "Payment verification error:",
                  error
                );

                onError?.(
                  error.response?.data
                    ?.message ||
                    "Payment verification failed"
                );
              }
            },
        };

        const razorpay =
          new window.Razorpay(
            options
          );

        razorpay.on(
          "payment.failed",
          (response) => {
            console.error(
              "Payment failed:",
              response.error
            );

            onError?.(
              response.error
                ?.description ||
                "Payment failed"
            );
          }
        );

        /*
         * Checkout must be opened
         * directly from user interaction.
         */

        razorpay.open();
      } catch (error) {
        console.error(
          "Payment error:",
          error
        );

        onError?.(
          error.response?.data
            ?.message ||
            error.message ||
            "Unable to start payment"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <button
      type="button"
      onClick={
        handlePayment
      }
      disabled={loading}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-4 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading ? (
        <>
          <Loader2
            size={18}
            className="animate-spin"
          />

          Processing...
        </>
      ) : (
        <>
          <ShieldCheck
            size={18}
          />

          Pay ₹
          {booking.totalAmount}
        </>
      )}
    </button>
  );
}

export default PaymentButton;