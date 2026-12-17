import React from "react";
import { QRCodeSVG } from "qrcode.react";
export const QrCodeDisplay = ({value, size = 160, darkColor = "#0f172a", lightColor = "#ffffff", className = ""}: {value: string; size?: number; darkColor?: string; lightColor?: string; className?: string}) => <QRCodeSVG value={value} size={size} fgColor={darkColor} bgColor={lightColor} className={className} aria-label="Scannable QR code" />;
