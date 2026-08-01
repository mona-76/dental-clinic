/**
 * Frontend data layer.
 *
 * Currently uses local fixture data with simulated delay.
 * Later replace the function bodies with fetch()
 * calls to Spring Boot REST APIs.
 */

import { doctors } from "./doctors";
import { services } from "./clinic";

export const API_BASE_URL = "/api/v1";

const latency = (ms = 650) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getServices() {
  await latency(200);

  return services;
}

export async function getDoctors() {
  await latency(200);

  return doctors;
}

/**
 * POST /api/v1/appointments
 */

export async function createAppointment(request) {
  await latency(1400);

  const reference = `LDS-${new Date().getFullYear()}-${Math.floor(
    1000 + Math.random() * 9000,
  )}`;

  return {
    reference,

    status: "CONFIRMED",

    request,
  };
}
