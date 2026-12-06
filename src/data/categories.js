export const API_BASE_URL =
  "https://raw.githubusercontent.com/docyx/pc-part-dataset/main/data/json/";

export const CATEGORIES = [
  {
    id: "cpu",
    nameKey: "cat_cpu",
    shortNameKey: "cat_cpu_short",
    icon: "bi-cpu",
    fields: [
      { key: "price", labelKey: "field_price" },
      { key: "core_count", labelKey: "field_core_count" },
      { key: "core_clock", labelKey: "field_core_clock" },
      { key: "boost_clock", labelKey: "field_boost_clock" },
      { key: "microarchitecture", labelKey: "field_microarchitecture" },
      { key: "tdp", labelKey: "field_tdp" },
      { key: "graphics", labelKey: "field_graphics" }
    ]
  },
  {
    id: "video-card",
    nameKey: "cat_gpu",
    shortNameKey: "cat_gpu_short",
    icon: "bi-gpu-card",
    fields: [
      { key: "price", labelKey: "field_price" },
      { key: "chipset", labelKey: "field_chipset" },
      { key: "memory", labelKey: "field_memory" },
      { key: "core_clock", labelKey: "field_core_clock" },
      { key: "boost_clock", labelKey: "field_boost_clock" },
      { key: "length", labelKey: "field_length" },
      { key: "color", labelKey: "field_color" }
    ]
  },
  {
    id: "motherboard",
    nameKey: "cat_mobo",
    shortNameKey: "cat_mobo_short",
    icon: "bi-motherboard",
    fields: [
      { key: "price", labelKey: "field_price" },
      { key: "socket", labelKey: "field_socket" },
      { key: "form_factor", labelKey: "field_form_factor" },
      { key: "max_memory", labelKey: "field_max_memory" },
      { key: "memory_slots", labelKey: "field_memory_slots" },
      { key: "color", labelKey: "field_color" }
    ]
  },
  {
    id: "memory",
    nameKey: "cat_ram",
    shortNameKey: "cat_ram_short",
    icon: "bi-memory",
    fields: [
      { key: "price", labelKey: "field_price" },
      { key: "speed", labelKey: "field_speed" },
      { key: "modules", labelKey: "field_modules" },
      { key: "cas_latency", labelKey: "field_cas_latency" },
      { key: "first_word_latency", labelKey: "field_first_word_latency" },
      { key: "price_per_gb", labelKey: "field_price_per_gb" },
      { key: "color", labelKey: "field_color" }
    ]
  },
  {
    id: "internal-hard-drive",
    nameKey: "cat_storage",
    shortNameKey: "cat_storage_short",
    icon: "bi-device-hdd",
    fields: [
      { key: "price", labelKey: "field_price" },
      { key: "capacity", labelKey: "field_capacity" },
      { key: "type", labelKey: "field_type" },
      { key: "form_factor", labelKey: "field_form_factor" },
      { key: "interface", labelKey: "field_interface" },
      { key: "cache", labelKey: "field_cache" },
      { key: "price_per_gb", labelKey: "field_price_per_gb" }
    ]
  },
  {
    id: "power-supply",
    nameKey: "cat_psu",
    shortNameKey: "cat_psu_short",
    icon: "bi-lightning-charge",
    fields: [
      { key: "price", labelKey: "field_price" },
      { key: "wattage", labelKey: "field_wattage" },
      { key: "efficiency", labelKey: "field_efficiency" },
      { key: "modular", labelKey: "field_modular" },
      { key: "type", labelKey: "field_type" },
      { key: "color", labelKey: "field_color" }
    ]
  },
  {
    id: "case",
    nameKey: "cat_case",
    shortNameKey: "cat_case_short",
    icon: "bi-pc",
    fields: [
      { key: "price", labelKey: "field_price" },
      { key: "type", labelKey: "field_type" },
      { key: "side_panel", labelKey: "field_side_panel" },
      { key: "external_volume", labelKey: "field_external_volume" },
      { key: "internal_35_bays", labelKey: "field_internal_35_bays" },
      { key: "color", labelKey: "field_color" }
    ]
  },
  {
    id: "cpu-cooler",
    nameKey: "cat_cooler",
    shortNameKey: "cat_cooler_short",
    icon: "bi-fan",
    fields: [
      { key: "price", labelKey: "field_price" },
      { key: "rpm", labelKey: "field_rpm" },
      { key: "noise_level", labelKey: "field_noise_level" },
      { key: "size", labelKey: "field_size" },
      { key: "color", labelKey: "field_color" }
    ]
  },
  {
    id: "monitor",
    nameKey: "cat_monitor",
    shortNameKey: "cat_monitor_short",
    icon: "bi-display",
    fields: [
      { key: "price", labelKey: "field_price" },
      { key: "screen_size", labelKey: "field_screen_size" },
      { key: "resolution", labelKey: "field_resolution" },
      { key: "refresh_rate", labelKey: "field_refresh_rate" },
      { key: "response_time", labelKey: "field_response_time" },
      { key: "panel_type", labelKey: "field_panel_type" },
      { key: "aspect_ratio", labelKey: "field_aspect_ratio" }
    ]
  }
];

export function formatFieldValue(key, value, noDataText) {
  if (value === null || value === undefined || value === "") {
    return noDataText || "No data";
  }

  if (key === "price" || key === "price_per_gb") {
    return "$" + Number(value).toFixed(2);
  }

  if (key === "speed" && Array.isArray(value)) {
    return "DDR" + value[0] + "-" + value[1];
  }

  if (key === "modules" && Array.isArray(value)) {
    return value[0] + " x " + value[1] + " GB";
  }

  if (key === "resolution" && Array.isArray(value)) {
    return value[0] + " x " + value[1];
  }

  if (Array.isArray(value)) {
    const text = value[0] + " - " + value[1];
    if (key === "rpm") return text + " RPM";
    if (key === "noise_level") return text + " dB";
    return text;
  }

  if (key === "core_clock" || key === "boost_clock") {
    if (Number(value) < 20) {
      return value + " GHz";
    }
    return value + " MHz";
  }

  if (key === "tdp" || key === "wattage") {
    return value + " W";
  }

  if (key === "memory" || key === "max_memory") {
    return value + " GB";
  }

  if (key === "capacity") {
    if (Number(value) >= 1000) {
      return Number(value) / 1000 + " TB";
    }
    return value + " GB";
  }

  if (key === "cache") {
    return value + " MB";
  }

  if (key === "length" || key === "size") {
    return value + " mm";
  }

  if (key === "screen_size") {
    return value + '"';
  }

  if (key === "refresh_rate") {
    return value + " Hz";
  }

  if (key === "response_time") {
    return value + " ms";
  }

  if (key === "noise_level") {
    return value + " dB";
  }

  if (key === "rpm") {
    return value + " RPM";
  }

  if (key === "first_word_latency") {
    return value + " ns";
  }

  if (key === "external_volume") {
    return value + " L";
  }

  return String(value);
}

export function getCheapestPart(list) {
  if (!list || list.length === 0) {
    return null;
  }

  let best = null;
  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    if (item.price !== null && item.price !== undefined) {
      if (best === null || Number(item.price) < Number(best.price)) {
        best = item;
      }
    }
  }

  if (best === null) {
    return list[0];
  }
  return best;
}

export function getPerformanceScore(categoryId, part) {
  if (categoryId === "cpu") {
    const cores = Number(part.core_count) || 0;
    const clock = Number(part.boost_clock) || Number(part.core_clock) || 0;
    return cores * 100 + clock * 10;
  }

  if (categoryId === "video-card") {
    const vram = Number(part.memory) || 0;
    const clock = Number(part.boost_clock) || Number(part.core_clock) || 0;
    return vram * 1000 + clock;
  }

  if (categoryId === "motherboard") {
    const maxRam = Number(part.max_memory) || 0;
    const slots = Number(part.memory_slots) || 0;
    return maxRam + slots * 10;
  }

  if (categoryId === "memory") {
    let totalGb = 0;
    if (Array.isArray(part.modules)) {
      totalGb = (Number(part.modules[0]) || 0) * (Number(part.modules[1]) || 0);
    }
    let speed = 0;
    if (Array.isArray(part.speed)) {
      speed = Number(part.speed[1]) || 0;
    }
    const cl = Number(part.cas_latency) || 0;
    return totalGb * 1000 + speed - cl;
  }

  if (categoryId === "internal-hard-drive") {
    const capacity = Number(part.capacity) || 0;
    const ssdBonus = part.type === "SSD" ? 5000 : 0;
    return capacity + ssdBonus;
  }

  if (categoryId === "power-supply") {
    return Number(part.wattage) || 0;
  }

  if (categoryId === "case") {
    const vol = Number(part.external_volume) || 0;
    const bays = Number(part.internal_35_bays) || 0;
    return vol + bays * 5;
  }

  if (categoryId === "cpu-cooler") {
    const size = Number(part.size) || 0;
    let rpm = 0;
    if (Array.isArray(part.rpm)) {
      rpm = Number(part.rpm[1]) || 0;
    } else {
      rpm = Number(part.rpm) || 0;
    }
    return size * 10 + rpm;
  }

  if (categoryId === "monitor") {
    const hz = Number(part.refresh_rate) || 0;
    let width = 0;
    if (Array.isArray(part.resolution)) {
      width = Number(part.resolution[0]) || 0;
    }
    return hz * 10 + width / 10;
  }

  return 0;
}

export function getBestPerformancePart(categoryId, list) {
  if (!list || list.length === 0) {
    return null;
  }

  let best = list[0];
  let bestScore = getPerformanceScore(categoryId, list[0]);

  for (let i = 1; i < list.length; i++) {
    const score = getPerformanceScore(categoryId, list[i]);
    if (score > bestScore) {
      best = list[i];
      bestScore = score;
    }
  }

  return best;
}
