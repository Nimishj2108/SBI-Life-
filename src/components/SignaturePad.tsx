import React, { useEffect, useRef, useState } from 'react';
import { Eraser, PenLine } from 'lucide-react';

interface SignaturePadProps {
  value: string | null;
  onChange: (dataUrl: string | null) => void;
}

export const SignaturePad: React.FC<SignaturePadProps> = ({ value, onChange }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const hasInkRef = useRef(Boolean(value));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (value) {
      const img = new Image();
      img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      };
      img.src = value;
      hasInkRef.current = true;
    }
  }, []);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.setPointerCapture(e.pointerId);
    const pt = getPoint(e);
    ctx.strokeStyle = '#08275E';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    setIsDrawing(true);
    hasInkRef.current = true;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const pt = getPoint(e);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (canvas && hasInkRef.current) {
      onChange(canvas.toDataURL('image/png'));
    }
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hasInkRef.current = false;
    onChange(null);
  };

  const handleSampleSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#08275E';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Elegant handwritten-style curve for "R. Sharma"
    ctx.beginPath();
    ctx.moveTo(58, 92);
    ctx.bezierCurveTo(64, 48, 88, 34, 96, 56);
    ctx.bezierCurveTo(100, 68, 72, 74, 70, 74);
    ctx.bezierCurveTo(86, 76, 98, 90, 114, 86);
    ctx.bezierCurveTo(124, 84, 130, 72, 138, 76);
    ctx.bezierCurveTo(146, 80, 154, 94, 166, 78);
    ctx.bezierCurveTo(176, 62, 186, 48, 196, 52);
    ctx.bezierCurveTo(204, 55, 194, 86, 212, 82);
    ctx.bezierCurveTo(226, 79, 236, 66, 246, 74);
    ctx.bezierCurveTo(254, 80, 266, 72, 278, 78);
    ctx.bezierCurveTo(292, 84, 308, 70, 326, 74);
    ctx.stroke();

    // Subtle underline flourish
    ctx.strokeStyle = '#014C90';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(52, 102);
    ctx.bezierCurveTo(140, 96, 240, 94, 338, 98);
    ctx.stroke();

    hasInkRef.current = true;
    onChange(canvas.toDataURL('image/png'));
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-[#08275E]">
          Digital Signature (Canvas Pad)
        </label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSampleSignature}
            className="text-[11px] font-bold text-[#014C90] hover:text-[#08275E] flex items-center gap-1 cursor-pointer"
          >
            <PenLine className="w-3 h-3" />
            Use Sample Signature
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="text-[11px] font-semibold text-[#475569] hover:text-[#B00061] flex items-center gap-1 cursor-pointer"
          >
            <Eraser className="w-3 h-3" />
            Clear
          </button>
        </div>
      </div>

      <div className="relative rounded-lg border border-[#C6D1DB] bg-[#F5F7FA] overflow-hidden">
        <canvas
          ref={canvasRef}
          width={420}
          height={128}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="w-full h-[116px] touch-none cursor-crosshair block bg-white"
          aria-label="Draw your signature here"
        />
        <div className="pointer-events-none absolute left-6 right-6 bottom-6 border-b border-dashed border-[#C6D1DB]" />
        {!value && (
          <span className="pointer-events-none absolute left-6 bottom-1.5 text-[10px] text-[#94A3B8]">
            Sign above or click “Use Sample Signature”
          </span>
        )}
      </div>
    </div>
  );
};
