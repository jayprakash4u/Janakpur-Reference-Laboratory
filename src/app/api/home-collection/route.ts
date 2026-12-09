const whatsappNumber = "9779808963310";

function field(form: FormData, name: string) {
  return String(form.get(name) ?? "").trim().slice(0, 500);
}

export async function POST(request: Request) {
  const form = await request.formData();
  const name = field(form, "name");
  const phone = field(form, "phone");
  const email = field(form, "email");
  const age = field(form, "age");
  const gender = field(form, "gender");
  const city = field(form, "city");
  const date = field(form, "date");
  const time = field(form, "time");
  const address = field(form, "address");
  const selection = field(form, "tests");
  const details = field(form, "details");

  if (!name || !phone || !age || !gender || !city || !date || !time || !address) {
    return new Response("Please complete all required booking details.", { status: 400 });
  }

  const message = [
    "Hello JRL, I would like to request a home collection.",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email || "Not provided"}`,
    `Age: ${age}`,
    `Gender: ${gender}`,
    `City: ${city}`,
    `Preferred date: ${date}`,
    `Preferred time: ${time}`,
    `Address: ${address}`,
    `Tests/package: ${selection || "Please help me choose"}`,
    `Brief details: ${details || "None"}`,
    "",
    "Please call me to confirm availability, preparation requirements, and the final amount.",
  ].join("\n");

  return Response.redirect(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, 303);
}
