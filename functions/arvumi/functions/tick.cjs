exports.handler = async (request) => {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.authorization !== `Bearer ${secret}`) {
    return { status: 401, body: "Unauthorized" };
  }
  return {
    status: 200,
    headers: { "content-type": "application/json" },
    body: { ok: true, run: request.headers["x-cron-run-id"] ?? null, at: new Date().toISOString() },
  };
};
