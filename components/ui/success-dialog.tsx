import { CheckCircle } from "lucide-react";

interface SuccessDialogProps {
  title: string;
  message: string;
}

export function SuccessDialog({ title, message }: SuccessDialogProps) {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 py-8">
      <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 bg-green-500/20">
        <CheckCircle className="h8 w-8 text-green-500" />
      </div>
      <div className="text-center">
        <h3 className="mb-2 text-lg font-semibold text-green-500">{title}</h3>
        <p className="text-gray-400">{message}</p>
      </div>
    </div>
  );
}
