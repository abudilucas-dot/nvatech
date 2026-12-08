import { describe, expect, it } from "vitest";
import { validate } from "@/components/site/Contact";

const request = {
  nome: "Pessoa Exemplo",
  empresa: "",
  servico: "Landing page",
  descricao: "Um projeto de exemplo.",
};

describe("Contact phone validation", () => {
  it.each(["(44) 99999-0000", "+55 (44) 99999-0000", "(11) 3232-3232"])(
    "accepts a Brazilian number with DDD (%s)",
    (whatsapp) => {
      expect(validate({ ...request, whatsapp })).not.toHaveProperty("whatsapp");
    },
  );

  it.each(["123456789012345", "99999-0000", "texto44999990000", "+1 (212) 555-0100"])(
    "rejects invalid phone input (%s)",
    (whatsapp) => {
      expect(validate({ ...request, whatsapp })).toHaveProperty("whatsapp");
    },
  );
});
