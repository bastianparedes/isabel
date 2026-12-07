export async function GET(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");

  console.log("x-forwarded-for:", forwardedFor);

  return Response.json({ forwardedFor });
}
