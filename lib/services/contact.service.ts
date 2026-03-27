import prisma from "@/lib/prisma";
import { Resend } from "resend";
import { ContactInput } from "../validators/contact.schema";

const resend = new Resend(process.env.RESEND_API_KEY);

export const createContactMessage = async (data: ContactInput) => {
  // 1. Save to Database (using 'message' model from your schema)
  const messageEntry = await prisma.message.create({
    data: {
      name: data.name,
      email: data.email,
      subject: data.subject || "No Subject",
      body: data.body,
      read: false,
    },
  });

  // 2. Notification (Optional - requires RESEND_API_KEY in .env)
  if (process.env.RESEND_API_KEY) {
    try {
      await resend.emails.send({
        from: "Portfolio <onboarding@resend.dev>",
        to: process.env.ADMIN_EMAIL || "",
        subject: `New Inquiry: ${data.subject || "Portfolio Contact"}`,
        html: `<p><strong>From:</strong> ${data.name} (${data.email})</p><p>${data.body}</p>`,
      });
    } catch (error) {
      console.error("Mail error:", error);
    }
  }

  return messageEntry;
};

export const getAllMessages = async () => {
  return await prisma.message.findMany({
    orderBy: { createdAt: "desc" },
  });
};

export const updateMessageStatus = async (id: string, read: boolean) => {
  return await prisma.message.update({
    where: { id },
    data: { read },
  });
};

export const deleteMessage = async (id: string) => {
  return await prisma.message.delete({
    where: { id },
  });
};
