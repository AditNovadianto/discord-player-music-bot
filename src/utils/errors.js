function safeErrorMessage(error, fallback = 'Terjadi kesalahan yang tidak diketahui.') {
  const raw = error instanceof Error ? error.message : String(error || fallback);
  const compact = raw.replace(/\s+/g, ' ').trim();

  if (!compact) return fallback;

  return compact.length > 500
    ? `${compact.slice(0, 497)}...`
    : compact;
}

module.exports = { safeErrorMessage };
