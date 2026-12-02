const MARKER = "e2e-marker-change";

exports.handler = async (request) => {
  const query = new URLSearchParams(request.query ?? "");
  return {
    status: 200,
    headers: { "content-type": "application/json" },
    body: {
      marker: MARKER,
      message: process.env.E2E_MESSAGE ?? null,
      method: request.method,
      name: query.get("name"),
    },
  };
};
