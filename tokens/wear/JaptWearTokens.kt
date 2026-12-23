// AUTO-GENERATED FROM tokens/tokens.json (v1.3.1) — DO NOT EDIT MANUALLY.
package dev.japt.designsystem.wear

import android.content.Context
import android.provider.Settings
import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

/**
 * JAPT. Wear OS Compose Tokens (v1.3.1)
 * Mandatory True AMOLED #000000 canvas + Low-Power AOD palette.
 */
object JaptWearTokens {
    // True AMOLED (Active)
    val Canvas = Color(0xFF000000)
    val Surface1 = Color(0xFF141417)
    val Surface2 = Color(0xFF1C1C20)
    val BorderGrid = Color(0xFF27272A)
    val TextPrimary = Color(0xFFF4F4F5)
    val TextSecondary = Color(0xFFA1A1AA)
    val Crimson = Color(0xFFDC2626)
    val DangerText = Color(0xFFEF4444)

    // Low-Power Ambient / Always-On Display (AOD)
    val AodCanvas = Color(0xFF000000)
    val AodStroke = Color(0xFF52525B)
    val AodCore = Color(0xFF991B1B)

    // Circular Safe Zone (66dp / 108dp) & Geometry
    const val CircularSafeZoneRatio: Float = 0.61f
    val BorderWidth: Dp = 1.dp
    val ControlRadius: Dp = 4.dp

    // Mechanical Motion (Zero Bounce)
    val MechanicalEasing = CubicBezierEasing(0.22f, 1f, 0.36f, 1f)
    const val DurationInstant: Int = 100
    const val DurationFast: Int = 150
    const val DurationNormal: Int = 250
    const val DurationSkeleton: Int = 1400

    /**
     * Honor system reduced-motion setting on Wear OS / Android:
     * When true, replace AI Thinking diamond pulse with a static indicator ("PROC //").
     */
    fun isReducedMotionEnabled(context: Context): Boolean {
        val scale = Settings.Global.getFloat(
            context.contentResolver,
            Settings.Global.ANIMATOR_DURATION_SCALE,
            1f
        )
        return scale == 0f
    }
}
