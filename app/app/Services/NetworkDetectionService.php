<?php

namespace App\Services;

use Illuminate\Http\Request;

/**
 * Network Detection Service
 * 
 * Detects whether the client is on LAN (local network) or Internet
 * and optimizes routing accordingly for faster file transfers.
 */
class NetworkDetectionService
{
    /**
     * Detect if the client is on local network (LAN).
     * 
     * @param string $ipAddress Client IP address
     * @return bool True if on LAN, false if on Internet
     */
    public function isLan(string $ipAddress): bool
    {
        // Private IP ranges for LAN detection
        $privateRanges = [
            '10.0.0.0/8',      // 10.0.0.0 - 10.255.255.255
            '172.16.0.0/12',   // 172.16.0.0 - 172.31.255.255
            '192.168.0.0/16',  // 192.168.0.0 - 192.168.255.255
            '127.0.0.0/8',     // localhost
            '169.254.0.0/16',  // link-local
        ];

        foreach ($privateRanges as $range) {
            if ($this->ipInRange($ipAddress, $range)) {
                return true;
            }
        }

        return false;
    }

    /**
     * Check if IP is in CIDR range.
     * 
     * @param string $ip IP address to check
     * @param string $range CIDR range (e.g., 192.168.0.0/16)
     * @return bool
     */
    private function ipInRange(string $ip, string $range): bool
    {
        if (strpos($range, '/') === false) {
            return $ip === $range;
        }

        [$subnet, $bits] = explode('/', $range);
        
        $ip = ip2long($ip);
        $subnet = ip2long($subnet);
        
        if ($ip === false || $subnet === false) {
            return false;
        }
        
        $mask = -1 << (32 - $bits);
        $subnet &= $mask;
        
        return ($ip & $mask) == $subnet;
    }

    /**
     * Get optimal transfer method based on network type.
     * 
     * @param string $ipAddress Client IP address
     * @return string 'lan' or 'internet'
     */
    public function getTransferMode(string $ipAddress): string
    {
        return $this->isLan($ipAddress) ? 'lan' : 'internet';
    }

    /**
     * Get client IP address from request.
     * 
     * @param \Illuminate\Http\Request $request
     * @return string
     */
    public function getClientIp(Request $request): string
    {
        // Check for forwarded headers (when behind proxy)
        if ($request->header('X-Forwarded-For')) {
            return explode(',', $request->header('X-Forwarded-For'))[0];
        }
        
        if ($request->header('X-Real-IP')) {
            return $request->header('X-Real-IP');
        }
        
        return $request->ip();
    }

    /**
     * Estimate transfer speed based on network type.
     * 
     * @param string $ipAddress Client IP address
     * @return float Estimated speed multiplier (e.g., 2.5 for LAN being 2.5x faster)
     */
    public function getEstimatedSpeedMultiplier(string $ipAddress): float
    {
        return $this->isLan($ipAddress) ? 2.5 : 1.0;
    }
}
