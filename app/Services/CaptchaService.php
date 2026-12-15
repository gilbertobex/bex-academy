<?php

namespace App\Services;

use Illuminate\Support\Facades\Session;

class CaptchaService
{
    private const SESSION_KEY = 'bex_captcha_code';
    private const SESSION_EXPIRES_KEY = 'bex_captcha_expires_at';
    private const CHARACTERS = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
    private const LENGTH = 5;
    private const TTL_SECONDS = 600; // 10 minutes

    /**
     * Generate a new CAPTCHA code, store it in session, and return it.
     */
    public function generate(): string
    {
        $code = '';
        $maxIndex = strlen(self::CHARACTERS) - 1;

        for ($i = 0; $i < self::LENGTH; $i++) {
            $code .= self::CHARACTERS[random_int(0, $maxIndex)];
        }

        Session::put(self::SESSION_KEY, $code);
        Session::put(self::SESSION_EXPIRES_KEY, now()->addSeconds(self::TTL_SECONDS)->timestamp);

        return $code;
    }

    /**
     * Verify the provided CAPTCHA input and invalidate the stored code.
     */
    public function verify(string $input): bool
    {
        $expected = Session::pull(self::SESSION_KEY);
        $expiresAt = Session::pull(self::SESSION_EXPIRES_KEY);

        if (! is_string($expected) || ! is_int($expiresAt)) {
            return false;
        }

        if (now()->timestamp > $expiresAt) {
            return false;
        }

        return hash_equals(
            strtoupper($expected),
            strtoupper(trim($input))
        );
    }

    /**
     * Render an SVG representation of the given CAPTCHA code.
     */
    public function renderSvg(string $code): string
    {
        $width = 180;
        $height = 54;

        $svgParts = [];
        $svgParts[] = sprintf(
            '<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" viewBox="0 0 %d %d" role="img" aria-label="Código CAPTCHA">',
            $width,
            $height,
            $width,
            $height
        );

        // Background with subtle gradient
        $svgParts[] = '<defs>'
            . '<linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">'
            . '<stop offset="0%" stop-color="#F9FAFB"/>'
            . '<stop offset="100%" stop-color="#F3F4F6"/>'
            . '</linearGradient>'
            . '</defs>';
        $svgParts[] = sprintf('<rect width="%d" height="%d" rx="10" fill="url(#bg)"/>', $width, $height);

        // Decorative noise curves
        $lineColors = ['#E5E7EB', '#D1D5DB', '#FED7AA', '#FDBA74'];
        for ($i = 0; $i < 5; $i++) {
            $x1 = random_int(0, 30);
            $y1 = random_int(5, $height - 5);
            $cx = random_int(50, $width - 50);
            $cy = random_int(0, $height);
            $x2 = random_int($width - 30, $width);
            $y2 = random_int(5, $height - 5);
            $color = $lineColors[array_rand($lineColors)];
            $strokeWidth = random_int(1, 2);

            $svgParts[] = sprintf(
                '<path d="M %d %d Q %d %d %d %d" stroke="%s" stroke-width="%d" fill="none" opacity="0.7"/>',
                $x1,
                $y1,
                $cx,
                $cy,
                $x2,
                $y2,
                $color,
                $strokeWidth
            );
        }

        // Subtle noise dots
        for ($i = 0; $i < 24; $i++) {
            $cx = random_int(6, $width - 6);
            $cy = random_int(6, $height - 6);
            $r = random_int(1, 2);
            $color = $lineColors[array_rand($lineColors)];
            $svgParts[] = sprintf(
                '<circle cx="%d" cy="%d" r="%d" fill="%s" opacity="0.6"/>',
                $cx,
                $cy,
                $r,
                $color
            );
        }

        // Characters
        $charColors = ['#111827', '#1F2937', '#374151', '#C2410C', '#EA580C'];
        $length = strlen($code);
        $slotWidth = ($width - 24) / $length;

        for ($i = 0; $i < $length; $i++) {
            $char = htmlspecialchars($code[$i], ENT_XML1, 'UTF-8');
            $x = (int) round(14 + ($i * $slotWidth) + ($slotWidth / 2) + random_int(-3, 3));
            $y = random_int(34, 41);
            $angle = random_int(-18, 18);
            $fontSize = random_int(24, 28);
            $color = $charColors[array_rand($charColors)];

            $svgParts[] = sprintf(
                '<text x="%d" y="%d" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="%d" font-weight="700" fill="%s" text-anchor="middle" transform="rotate(%d %d %d)" letter-spacing="1">%s</text>',
                $x,
                $y,
                $fontSize,
                $color,
                $angle,
                $x,
                $y,
                $char
            );
        }

        // One subtle foreground line across characters
        $yStart = random_int(14, $height - 14);
        $yEnd = random_int(14, $height - 14);
        $svgParts[] = sprintf(
            '<line x1="10" y1="%d" x2="%d" y2="%d" stroke="#F05A28" stroke-width="1.2" opacity="0.35"/>',
            $yStart,
            $width - 10,
            $yEnd
        );

        $svgParts[] = '</svg>';

        return implode('', $svgParts);
    }
}
