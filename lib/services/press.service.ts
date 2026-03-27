import prisma from "@/lib/prisma";
import { CreatePressInput, UpdatePressInput } from "../validators/press.schema";

export const getAllPress = async () => {
  return await prisma.press.findMany({
    orderBy: {
      date: "desc",
    },
  });
};

export const getPressById = async (id: string) => {
  return await prisma.press.findUnique({
    where: { id },
  });
};

export const createPressEntry = async (data: CreatePressInput) => {
  return await prisma.press.create({
    data,
  });
};

export const updatePress = async (id: string, data: UpdatePressInput) => {
  return await prisma.press.update({
    where: { id },
    data,
  });
};

export const deletePress = async (id: string) => {
  return await prisma.press.delete({
    where: { id },
  });
};
