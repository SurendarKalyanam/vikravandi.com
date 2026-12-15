export function GET():Response {
    return new Response(
        JSON.stringify({success:true, message: "Server is running..."})
    );
}