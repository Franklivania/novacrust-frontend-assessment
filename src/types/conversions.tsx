import { Icon } from "@iconify/react";

export type PrimitiveCurrency = "eth" | "ngn" | "usdt" | "celo" | "ton" | "bnb" | "usd";

type ConversionGraph = {
  eth: "ngn" | "usd";
  usdt: "celo" | "ton" | "bnb" | "ngn" | "usd" | "eth";
};

type ConversionPair<From extends PrimitiveCurrency, To extends PrimitiveCurrency> =
  `${From}-${To}`;

export type Conversions = {
  [From in keyof ConversionGraph]: ConversionPair<
    From & PrimitiveCurrency,
    ConversionGraph[From] & PrimitiveCurrency
  >;
}[keyof ConversionGraph];

export type AmtConversions = {
  [C in Conversions]: number;
};

// Conversion ranges from - to
export const DEFAULT_AMT_CONVERSIONS: AmtConversions = {
  "eth-ngn": 4498757.34,
  "usdt-celo": 6.7,
  "usdt-ton": 0.64,
  "usdt-bnb": 0.0011,
  "usdt-ngn": 1458.9856,
  "usdt-usd": 0.999,
  "eth-usd": 1799.5029,
  "usdt-eth": 0.000555,
};

type InverseConversionMap = {
  "eth-ngn": "ngn-eth";
  "usdt-celo": "celo-usdt";
  "usdt-ton": "ton-usdt";
  "usdt-bnb": "bnb-usdt";
  "usdt-ngn": "ngn-usdt";
  "usdt-usd": "usd-usdt";
};

export type InverseConversion<C extends Conversions> =
  C extends keyof InverseConversionMap ? InverseConversionMap[C] : never;

// Union of all inverse pairs
export type InverseConversions = InverseConversion<Conversions>;

export function getPrimaryConversionIcon(conversion: Conversions) {
  switch (conversion) {
    case "eth-ngn":
      return <span className="size-6 bg-white rounded-full flex items-center justify-center">
        <Icon icon="logos:ethereum" />
      </span>;
    case "usdt-celo":
      return <Icon icon="cryptocurrency-color:usdt" className="size-6" />;
    case "usdt-ton":
      return <Icon icon="cryptocurrency-color:usdt" className="size-6" />;
    case "usdt-bnb":
      return <Icon icon="cryptocurrency-color:usdt" className="size-6" />;
    case "usdt-ngn":
      return <Icon icon="cryptocurrency-color:usdt" className="size-6" />;
    case "usdt-usd":
      return <Icon icon="cryptocurrency-color:usdt" className="size-6" />;
    case "eth-usd":
      return <span className="size-6 bg-white rounded-full flex items-center justify-center">
        <Icon icon="logos:ethereum" />
      </span>;
    case "usdt-eth":
      return <Icon icon="cryptocurrency-color:usdt" className="size-6" />;
  }
}

export function getSecondaryConversionIcon(conversion: Conversions) {
  switch (conversion) {
    case "eth-ngn":
      return <Icon icon="emojione:flag-for-nigeria" className="size-6" />;
    case "usdt-celo":
      return <span className="size-6 bg-[#FCFE53] rounded-full flex items-center justify-center">
        <Icon icon="token:celo" />
      </span>;
    case "usdt-ton":
      return <span className="size-6 bg-blue-500 text-white rounded-full flex items-center justify-center">
        <Icon icon="token:ton" />
      </span>
    case "usdt-bnb":
      return <span className="size-6 bg-yellow-500 rounded-full flex items-center justify-center">
        <Icon icon="ri:bnb-fill" />
      </span>;
    case "usdt-ngn":
      return <Icon icon="emojione:flag-for-nigeria" className="size-6" />;
    case "usdt-usd":
      return <Icon icon="raphael:dollar" className="size-6 text-green-900" />;
    case "eth-usd":
      return <Icon icon="raphael:dollar" className="size-6 text-green-900" />;
    case "usdt-eth":
      return <span className="size-6 bg-white rounded-full flex items-center justify-center">
        <Icon icon="logos:ethereum" />
      </span>;
  }
}