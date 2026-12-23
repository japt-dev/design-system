// AUTO-GENERATED FROM tokens/tokens.json (v1.4.0) — DO NOT EDIT MANUALLY.
package dev.japt.designsystem.tokens

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/**
 * JAPT. Swiss Industrial Minimalist Color Tokens (v1.4.0)
 * Rule: Disable Material You dynamicColor (dynamicColor = false) across all JAPT. apps.
 */
object JaptColors {
    // Dark Mode (Principal)
    val TrueAmoled = Color(0xFF000000)
    val CarbonMatte = Color(0xFF0C0C0E)
    val Surface1 = Color(0xFF141417)
    val Surface2 = Color(0xFF1C1C20)
    val LockStar = Color(0xEB0C0C0E)
    val GraphiteGrid = Color(0xFF27272A)
    val ControlBorder = Color(0xFF71717A)
    val OffWhite = Color(0xFFF4F4F5)
    val SilverGray = Color(0xFFA1A1AA)
    val TextMuted = Color(0xFF71717A)
    val Crimson = Color(0xFFDC2626)
    val TextOnDanger = Color(0xFFFFFFFF)
    val DangerTextDark = Color(0xFFEF4444)
    val SkeletonBase = Color(0xFF141417)
    val SkeletonHighlight = Color(0xFF1C1C20)

    // Light Mode
    val LightCanvas = Color(0xFFF4F4F5)
    val LightCanvasAlt = Color(0xFFF8F8FA)
    val LightSurface1 = Color(0xFFFFFFFF)
    val LightSurface2 = Color(0xFFE4E4E7)
    val LightBorder = Color(0xFFD4D4D8)
    val LightControlBorder = Color(0xFF71717A)
    val LightTextPrimary = Color(0xFF0C0C0E)
    val LightTextSecondary = Color(0xFF52525B)
    val DangerTextLight = Color(0xFFB91C1C)
    val SkeletonBaseLight = Color(0xFFE4E4E7)
    val SkeletonHighlightLight = Color(0xFFF4F4F5)

    // Heatmap 5-level scale
    val HeatmapDark = listOf(
        Color(0xFF1C1C20),
        Color(0xFF3F3F46),
        Color(0xFF71717A),
        Color(0xFFF4F4F5),
        Color(0xFFDC2626)
    )
    val HeatmapLight = listOf(
        Color(0xFFE4E4E7),
        Color(0xFFD4D4D8),
        Color(0xFFA1A1AA),
        Color(0xFF0C0C0E),
        Color(0xFFDC2626)
    )
}

/** Always apply with dynamicColor = false to preserve monochrome + surgical crimson identity. */
val JaptDarkColorScheme = darkColorScheme(
    primary = JaptColors.OffWhite,
    onPrimary = JaptColors.CarbonMatte,
    secondary = JaptColors.SilverGray,
    onSecondary = JaptColors.CarbonMatte,
    background = JaptColors.CarbonMatte,
    onBackground = JaptColors.OffWhite,
    surface = JaptColors.Surface1,
    onSurface = JaptColors.OffWhite,
    surfaceVariant = JaptColors.Surface2,
    onSurfaceVariant = JaptColors.SilverGray,
    outline = JaptColors.GraphiteGrid,
    error = JaptColors.Crimson,
    onError = JaptColors.TextOnDanger
)

/** Always apply with dynamicColor = false to preserve monochrome + surgical crimson identity. */
val JaptLightColorScheme = lightColorScheme(
    primary = JaptColors.LightTextPrimary,
    onPrimary = JaptColors.OffWhite,
    secondary = JaptColors.LightTextSecondary,
    onSecondary = JaptColors.LightSurface1,
    background = JaptColors.LightCanvas,
    onBackground = JaptColors.LightTextPrimary,
    surface = JaptColors.LightSurface1,
    onSurface = JaptColors.LightTextPrimary,
    surfaceVariant = JaptColors.LightSurface2,
    onSurfaceVariant = JaptColors.LightTextSecondary,
    outline = JaptColors.LightBorder,
    error = JaptColors.Crimson,
    onError = JaptColors.TextOnDanger
)

object JaptRadii {
    val Grid: Dp = 0.dp
    val Badge: Dp = 2.dp
    val Control: Dp = 4.dp
    val BorderWidth: Dp = 1.dp
}

object JaptSpace {
    val Space0: Dp = 0.dp
    val Space1: Dp = 4.dp
    val Space2: Dp = 8.dp
    val Space3: Dp = 12.dp
    val Space4: Dp = 16.dp
    val Space5: Dp = 20.dp
    val Space6: Dp = 24.dp
    val Space8: Dp = 32.dp
    val Space10: Dp = 40.dp
    val Space12: Dp = 48.dp
    val Space16: Dp = 64.dp
    val Space20: Dp = 80.dp
    val Space24: Dp = 96.dp
}

object JaptMotion {
    val MechanicalEasing = CubicBezierEasing(0.22f, 1f, 0.36f, 1f)
    const val BounceAllowed: Boolean = false

    const val Instant: Int = 100
    const val Fast: Int = 150
    const val Normal: Int = 250
    const val Slow: Int = 400
    const val Skeleton: Int = 1400
    const val Signature: Int = 1650
}

object JaptTypography {
    val Display = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
        fontSize = 48.sp,
        lineHeight = 50.sp
    )
    val H1 = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
        fontSize = 32.sp,
        lineHeight = 37.sp
    )
    val H2 = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
        fontSize = 22.sp,
        lineHeight = 28.sp
    )
    val H3 = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
        fontSize = 17.sp,
        lineHeight = 22.sp
    )
    val Body = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = 15.sp,
        lineHeight = 24.sp
    )
    val BodySm = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = 13.sp,
        lineHeight = 20.sp
    )
    val MonoLabel = TextStyle(
        fontFamily = FontFamily.Monospace,
        fontWeight = FontWeight.Medium,
        fontSize = 12.sp,
        lineHeight = 14.sp,
        fontFeatureSettings = "tnum"
    )
    val MonoMetric = TextStyle(
        fontFamily = FontFamily.Monospace,
        fontWeight = FontWeight.Medium,
        fontSize = 24.sp,
        lineHeight = 26.sp,
        fontFeatureSettings = "tnum"
    )
}
