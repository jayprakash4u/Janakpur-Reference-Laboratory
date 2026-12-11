const whatsappNumber = "9779808963310";

function field(form: FormData, name: string) {
  return String(form.get(name) ?? "").trim().slice(0, 500);
}

export async function POST(request: Request) {
  const form = await request.formData();
  const name = field(form, "name");
  const phone = field(form, "phone");

  if (field(form, "requestType")) {
    const requestType = field(form, "requestType");
    if (!name || !phone || !requestType) {
      return new Response("Please complete your name, phone number, and request type.", { status: 400 });
    }

    const message = [
      "Hello JRL, I would like to request an appointment.", "",
      `Request: ${requestType}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${field(form, "email") || "Not provided"}`,
    ].join("\n");

    return Response.redirect(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, 303);
  }

  const age = field(form, "age");
  const gender = field(form, "gender");
  const city = field(form, "city");
  const address = field(form, "address");
  const itemKind = field(form, "itemKind");
  const itemName = field(form, "itemName");

  if (!name || !phone || !age || !gender || !city || !address || !itemKind || !itemName) {
    return new Response("Please complete all required appointment details.", { status: 400 });
  }

  const message = [
    `Hello JRL, I would like to book a ${itemKind}.`, "",
    `${itemKind === "test" ? "Test" : "Package"}: ${itemName}`,
    `Listed price: Rs. ${field(form, "itemPrice")}`,
    `Name: ${name}`, `Phone: ${phone}`,
    `Email: ${field(form, "email") || "Not provided"}`,
    `Age: ${age}`, `Gender: ${gender}`,
    `City: ${city}`, `Address: ${address}`,
    `Brief details: ${field(form, "details") || "None"}`, "",
    "Please call me to confirm the appointment time, preparation requirements, and final amount.",
  ].join("\n");

  return Response.redirect(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, 303);
}
