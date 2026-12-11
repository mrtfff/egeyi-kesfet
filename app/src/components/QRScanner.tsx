import { useEffect, useRef, useState } from "react";
import jsQR from "jsqr";
import { Camera, RefreshCw } from "lucide-react";
import { useT } from "../lib/hooks";

export function QRScanner({ onPayload }: { onPayload: (data: unknown) => void }) {
  const t = useT();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);
  const stoppedRef = useRef(false);
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  const stop = () => {
    stoppedRef.current = true;
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  };

  const start = async () => {
    stop();
    stoppedRef.current = false;
    setError(null);
    setReady(false);
    if (!navigator.mediaDevices?.getUserMedia) {
      setError(t("cameraError"));
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      });
      streamRef.current = stream;
      const video = videoRef.current;
      if (!video) return;
      video.srcObject = stream;
      await video.play();
      setReady(true);

      const loop = () => {
        if (stoppedRef.current) return;
        const canvas = canvasRef.current;
        if (video.readyState >= 2 && canvas) {
          const w = video.videoWidth;
          const h = video.videoHeight;
          if (w && h) {
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext("2d", { willReadFrequently: true });
            if (ctx) {
              ctx.drawImage(video, 0, 0, w, h);
              const image = ctx.getImageData(0, 0, w, h);
              const result = jsQR(image.data, w, h, { inversionAttempts: "dontInvert" });
              if (result?.data) {
                try {
                  const payload = JSON.parse(result.data);
                  stop();
                  onPayload(payload);
                  return;
                } catch {
                  /* not our QR */
                }
              }
            }
          }
        }
        rafRef.current = requestAnimationFrame(loop);
      };
      rafRef.current = requestAnimationFrame(loop);
    } catch (e) {
      const name = e instanceof DOMException ? e.name : "";
      setError(name === "NotAllowedError" ? t("cameraPermission") : t("cameraError"));
    }
  };

  useEffect(() => {
    void start();
    return stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <div className="qr-scanner">
        <video ref={videoRef} className="qr-video" muted playsInline />
        {!ready && !error && (
          <div className="qr-scanner__hint">
            <Camera size={26} />
            <span>{t("scanQr")}</span>
          </div>
        )}
        <div className="qr-frame" />
      </div>
      <canvas ref={canvasRef} hidden />
      {error && (
        <div className="qr-scanner__error">
          <p>{error}</p>
          <button className="btn btn--ghost btn--sm" onClick={() => void start()}>
            <RefreshCw size={14} /> {t("scanQr")}
          </button>
        </div>
      )}
    </div>
  );
}
