'use client'
import { authClient } from "@/lib/auth-client";
import { AlertDialog, Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

const CancelBookingButton = ({ booking }) => {
    const router = useRouter();

    const handleCancel = async () => {
        const { data: tokenData } = await authClient.token();

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URI}/bookings/${booking._id}`, {
                method: "PATCH",
                headers: {
                    'Authorization': `Bearer ${tokenData?.token}`,
                }
            });
            const data = await res.json();

            if (data.modifiedCount > 0) {
                toast.success("Session Cancelled Successfully!");
                router.refresh();
            } else {
                toast.error(data.message || "Failed to cancel session");
            }
        } catch (error) {
            console.error("Cancel Error:", error);
            toast.error("Failed to cancel session");
        }
    };

    if (booking.status === "Cancelled") {
        return (
            <Button
                size="sm"
                variant="flat"
                isDisabled
                className="font-bold rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed"
            >
                Cancelled
            </Button>
        );
    }

    return (
        <div>
            <AlertDialog>
                {/* Trigger Button */}
                <Button
                    size="sm"
                    variant="flat"
                    className="font-bold rounded-xl bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 transition-all"
                >
                    Cancel Session
                </Button>

                <AlertDialog.Backdrop>
                    <AlertDialog.Container placement="center">
                        <AlertDialog.Dialog className="sm:max-w-[420px] bg-white dark:bg-[#0d1117] rounded-3xl p-6 shadow-2xl border border-gray-100 dark:border-gray-800">
                            <AlertDialog.CloseTrigger className="absolute right-4 top-4" />

                            <AlertDialog.Header className="flex flex-col items-center text-center gap-3">
                                <div className="p-4 bg-red-100 dark:bg-red-900/30 rounded-full">
                                    <AlertDialog.Icon status="danger" className="text-red-600 size-8" />
                                </div>
                                <AlertDialog.Heading className="text-xl font-bold text-gray-900 dark:text-white">
                                    Cancel Session Confirmation
                                </AlertDialog.Heading>
                            </AlertDialog.Header>

                            <AlertDialog.Body className="text-center py-4">
                                <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                                    Are you sure you want to cancel your session with <strong>{booking?.tutorName}</strong>?
                                    This action will release your slot back to the tutor.
                                </p>
                            </AlertDialog.Body>

                            <AlertDialog.Footer className="flex gap-3 justify-center mt-4">
                                <Button
                                    slot="close"
                                    variant="ghost"
                                    className="flex-1 rounded-xl h-12 font-semibold text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 border-none"
                                >
                                    Keep Session
                                </Button>
                                <Button
                                    onClick={handleCancel}
                                    slot="close"
                                    className="flex-1 rounded-xl h-12 font-bold bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-200 dark:shadow-none transition-all uppercase text-xs tracking-widest"
                                >
                                    Yes, Cancel
                                </Button>
                            </AlertDialog.Footer>
                        </AlertDialog.Dialog>
                    </AlertDialog.Container>
                </AlertDialog.Backdrop>
            </AlertDialog>
        </div>
    );
};

export default CancelBookingButton;