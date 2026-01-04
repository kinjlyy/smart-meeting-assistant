"use client";

import { useCallStateHooks } from "@stream-io/video-react-sdk";

export default function CustomCallControls({ onLeave }) {
    const { useMicrophoneState, useCameraState } = useCallStateHooks();
    const { microphone, isMute: isMicMuted } = useMicrophoneState();
    const { camera, isMute: isCamMuted } = useCameraState();

    return (
        <div className="flex gap-4 items-center">
            <button
                onClick={() => microphone.toggle()}
                className={`p-3 rounded-full font-bold transition-all ${isMicMuted ? "bg-red-500 hover:bg-red-600" : "bg-gray-600 hover:bg-gray-500"
                    }`}
                title={isMicMuted ? "Unmute Microphone" : "Mute Microphone"}
            >
                {isMicMuted ? "🔇 Unmute" : "🎤 Mute"}
            </button>

            <button
                onClick={() => camera.toggle()}
                className={`p-3 rounded-full font-bold transition-all ${isCamMuted ? "bg-red-500 hover:bg-red-600" : "bg-gray-600 hover:bg-gray-500"
                    }`}
                title={isCamMuted ? "Turn On Camera" : "Turn Off Camera"}
            >
                {isCamMuted ? "📷 Start Video" : "🚫 Stop Video"}
            </button>

            <button
                onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    alert("Link copied! Share it with others to invite them.");
                }}
                className="p-3 bg-blue-600 hover:bg-blue-700 rounded-full font-bold transition-all"
                title="Copy Meeting Link"
            >
                🔗 Copy Link
            </button>

            <button
                onClick={onLeave}
                className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-full font-bold transition-all"
            >
                End Call
            </button>
        </div>
    );
}
