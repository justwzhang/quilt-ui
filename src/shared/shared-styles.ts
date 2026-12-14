export type QuiltComponentVarients = "primary" | "secondary" | "success" | "info" | "warning" | "help" | "danger" | "contrast"

export const FILLED_COLORS:Record<QuiltComponentVarients, string> = {
    primary: "bg-blue-500 text-white",
    secondary: "bg-gray-200 text-gray-500",
    success: "bg-green-500 text-white",
    info: "bg-teal-500 text-white",
    warning: "bg-orange-500 text-white",
    help: "bg-purple-500 text-white",
    danger: "bg-red-500 text-white",
    contrast: "bg-black text-white"
}

export const FILLED_HOVER_COLORS: Record<QuiltComponentVarients, string> = {
  primary:   "hover:bg-blue-600",
  secondary: "hover:bg-gray-300 ",
  success:   "hover:bg-green-600",
  info:      "hover:bg-teal-600",
  warning:   "hover:bg-orange-600",
  help:      "hover:bg-purple-600",
  danger:    "hover:bg-red-600",
  contrast:  "hover:bg-gray-800"
}

export const OUTLINED_COLORS:Record<QuiltComponentVarients, string> = {
    primary: "border-blue-400",
    secondary: "border-gray-200",
    success: "border-green-400",
    info: "border-teal-400",
    warning: "border-orange-400",
    help: "border-purple-400",
    danger: "border-red-400",
    contrast: "border-black"
}

export const OUTLINED_HOVER_COLORS: Record<QuiltComponentVarients, string> = {
  primary:   "hover:bg-blue-200",
  secondary: "hover:bg-gray-200 ",
  success:   "hover:bg-green-200",
  info:      "hover:bg-teal-200",
  warning:   "hover:bg-orange-200",
  help:      "hover:bg-purple-200",
  danger:    "hover:bg-red-200",
  contrast:  "hover:bg-gray-200"
}

export const OUTLINED_TEXT_COLORS: Record<QuiltComponentVarients, string> = {
    primary:   "text-blue-400",
    secondary: "text-gray-400 ",
    success:   "text-green-400",
    info:      "text-teal-400",
    warning:   "text-orange-400",
    help:      "text-purple-400",
    danger:    "text-red-400",
    contrast:  "text-black"
}