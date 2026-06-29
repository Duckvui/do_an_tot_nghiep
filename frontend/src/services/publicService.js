import { getAll } from "./api";

export const getDoctors = () =>
  getAll("/public/bac-si");

export const getServices = () =>
  getAll("/public/dich-vu");