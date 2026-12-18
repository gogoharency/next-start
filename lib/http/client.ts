"use client";

import axios from "axios";

export const http = axios.create({
  baseURL: "/api/backend",
  timeout: 20000,
});
