import React, { useState } from 'react';
import { Flower2 } from 'lucide-react';

export function SafeImage({
  src,
  alt = '',
  className = '',
  wrapperClassName = '',
  imgStyle,
  loading = 'lazy',
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#FAF7F2] text-[#5A6216] p-6 text-center ${wrapperClassName}`}
      >
        <Flower2 className="w-8 h-8 opacity-60 mb-2" />
        <span className="text-xs font-medium text-[#646865]">{alt || "Let's Talk Flowers"}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#FAF7F2] ${wrapperClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        style={imgStyle}
        onError={() => setFailed(true)}
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover ${className}`}
      />
    </div>
  );
}
