import type { Metadata } from "next";
import CustomerLogin from "./CustomerLogin";

export const metadata: Metadata = {
  title: "Masuk",
  description: "Masuk ke Coffe Abidzar dengan kode email, SMS, Google, atau Facebook.",
};

export default function LoginPage() {
  return <CustomerLogin />;
}
