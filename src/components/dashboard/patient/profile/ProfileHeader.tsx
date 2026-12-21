
"use client";

import { useRef, useState } from "react";
import { Camera, UserRound, X } from "lucide-react";
import { Panel } from "@/components/dashboard/patient/PatientUI";

interface ProfileHeaderProps {
    name: string;
    patientId: string;
    avatar?: string | null;
    onAvatarChange?: (file: File) => void;
}

export default function ProfileHeader({
    name,
    patientId,
    avatar,
    onAvatarChange,
}: ProfileHeaderProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(null);

    function handleFileChange(file?: File) {
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("Image size must be under 5MB.");
            return;
        }

        if (preview) URL.revokeObjectURL(preview);

        const imageUrl = URL.createObjectURL(file);
        setPreview(imageUrl);
        onAvatarChange?.(file);
    }

    const image = preview || avatar;

    return (
        <Panel
            title="Profile Information"
            description="Manage your profile photo and account information."
        >
            <div className="flex flex-wrap items-center gap-5 p-5 sm:p-6">
                <div className="relative">
                    <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-teal-100 bg-teal-50 text-teal-700">
                        {image ? (
                            <img
                                src={image}
                                alt={name || "Patient profile"}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <UserRound size={36} />
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => inputRef.current?.click()}
                        className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-teal-700 text-white hover:bg-teal-800"
                        aria-label="Change profile photo"
                    >
                        <Camera size={15} />
                    </button>

                    <input
                        ref={inputRef}
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="hidden"
                        onChange={(event) =>
                            handleFileChange(event.target.files?.[0])
                        }
                    />
                </div>

                <div className="min-w-0 flex-1">
                    <h2 className="text-lg font-bold text-[#0F2942]">
                        {name || "Patient"}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Patient · Patient ID: {patientId}
                    </p>

                    <p className="mt-2 text-xs text-slate-400">
                        JPG, PNG or WebP · Maximum 5MB
                    </p>
                </div>

                {preview && (
                    <button
                        type="button"
                        onClick={() => {
                            URL.revokeObjectURL(preview);
                            setPreview(null);
                            if (inputRef.current) {
                                inputRef.current.value = "";
                            }
                        }}
                        className="flex items-center gap-1 text-sm text-red-600 hover:text-red-700"
                    >
                        <X size={15} />
                        Cancel
                    </button>
                )}
            </div>
        </Panel>
    );
}
