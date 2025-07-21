import React from 'react';

interface QRCodeProps {
    value: string;
    size?: number;
}

export const QRCode: React.FC<QRCodeProps> = ({ value, size = 200 }) => {
    // Simple QR code placeholder - in production, you'd use a proper QR code library
    const qrCodeSvg = `
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${size}" height="${size}" fill="#fff"/>
      <rect x="20" y="20" width="20" height="20" fill="#000"/>
      <rect x="60" y="20" width="20" height="20" fill="#000"/>
      <rect x="100" y="20" width="20" height="20" fill="#000"/>
      <rect x="140" y="20" width="20" height="20" fill="#000"/>
      <rect x="180" y="20" width="20" height="20" fill="#000"/>
      
      <rect x="20" y="60" width="20" height="20" fill="#000"/>
      <rect x="180" y="60" width="20" height="20" fill="#000"/>
      
      <rect x="20" y="100" width="20" height="20" fill="#000"/>
      <rect x="60" y="100" width="20" height="20" fill="#000"/>
      <rect x="100" y="100" width="20" height="20" fill="#000"/>
      <rect x="140" y="100" width="20" height="20" fill="#000"/>
      <rect x="180" y="100" width="20" height="20" fill="#000"/>
      
      <rect x="20" y="140" width="20" height="20" fill="#000"/>
      <rect x="180" y="140" width="20" height="20" fill="#000"/>
      
      <rect x="20" y="180" width="20" height="20" fill="#000"/>
      <rect x="60" y="180" width="20" height="20" fill="#000"/>
      <rect x="100" y="180" width="20" height="20" fill="#000"/>
      <rect x="140" y="180" width="20" height="20" fill="#000"/>
      <rect x="180" y="180" width="20" height="20" fill="#000"/>
      
      <!-- Corner squares -->
      <rect x="10" y="10" width="40" height="40" fill="none" stroke="#000" stroke-width="2"/>
      <rect x="150" y="10" width="40" height="40" fill="none" stroke="#000" stroke-width="2"/>
      <rect x="10" y="150" width="40" height="40" fill="none" stroke="#000" stroke-width="2"/>
      
      <rect x="15" y="15" width="30" height="30" fill="#000"/>
      <rect x="155" y="15" width="30" height="30" fill="#000"/>
      <rect x="15" y="155" width="30" height="30" fill="#000"/>
      
      <rect x="20" y="20" width="20" height="20" fill="#fff"/>
      <rect x="160" y="20" width="20" height="20" fill="#fff"/>
      <rect x="20" y="160" width="20" height="20" fill="#fff"/>
      
      <text x="${size / 2}" y="${size / 2 + 5}" text-anchor="middle" font-family="monospace" font-size="12px" fill="#666">UPI Payment</text>
    </svg>
  `;

    const dataUrl = `data:image/svg+xml;base64,${btoa(qrCodeSvg)}`;

    return (
        <div className="flex flex-col items-center">
            <img
                src={dataUrl}
                alt={`QR Code for ${value}`}
                className="border-2 border-gray-200 rounded-lg"
                width={size}
                height={size}
            />
            <p className="mt-2 text-sm text-gray-600 text-center max-w-xs">
                Scan to pay ₹500 registration fee
            </p>
        </div>
    );
};