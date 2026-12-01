"use client";

import { useState } from "react";

function money(value: number) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

export function Calculator() {
  const [price, setPrice] = useState("800000");
  const [rent, setRent] = useState("4000");
  const [cost, setCost] = useState("14000");
  const [vacancy, setVacancy] = useState("8");

  const priceN = Number(price);
  const rentN = Math.max(0, Number(rent) || 0);
  const costN = Math.max(0, Number(cost) || 0);
  const vacancyN = Math.max(0, Math.min(100, Number(vacancy) || 0));
  const noi = rentN * 12 * (1 - vacancyN / 100) - costN;
  const cap = priceN > 0 ? `${((noi / priceN) * 100).toFixed(2)}%` : "—";

  return (
    <div className="rounded-md border border-line bg-[#efeee6] p-[30px] max-[600px]:p-[18px]">
      <h3 className="font-bold">Rental yield calculator</h3>
      <p className="mt-1 text-[11px] text-muted">USD · Unlevered estimate</p>
      <div className="mt-5 grid grid-cols-2 gap-x-3.5 gap-y-[9px] max-[600px]:grid-cols-1">
        <label className="text-xs font-semibold">
          Purchase price ($)
          <input
            type="number"
            min={1}
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            className="mt-[5px] block w-full rounded border border-[#cfd2c8] bg-white px-[11px] py-[11px] font-normal text-ink"
          />
        </label>
        <label className="text-xs font-semibold">
          Monthly potential rent ($)
          <input
            type="number"
            min={0}
            value={rent}
            onChange={(event) => setRent(event.target.value)}
            className="mt-[5px] block w-full rounded border border-[#cfd2c8] bg-white px-[11px] py-[11px] font-normal text-ink"
          />
        </label>
        <label className="text-xs font-semibold">
          Annual operating costs ($)
          <input
            type="number"
            min={0}
            value={cost}
            onChange={(event) => setCost(event.target.value)}
            className="mt-[5px] block w-full rounded border border-[#cfd2c8] bg-white px-[11px] py-[11px] font-normal text-ink"
          />
        </label>
        <label className="text-xs font-semibold">
          Vacancy allowance (%)
          <input
            type="number"
            min={0}
            max={100}
            value={vacancy}
            onChange={(event) => setVacancy(event.target.value)}
            className="mt-[5px] block w-full rounded border border-[#cfd2c8] bg-white px-[11px] py-[11px] font-normal text-ink"
          />
        </label>
      </div>
      <div className="mt-4 flex justify-between gap-3 border-t border-line pt-[17px]" aria-live="polite">
        <div>
          <span className="text-[11px] text-muted">Net operating income</span>
          <strong className="block font-serif text-[31px] font-normal tracking-tight max-[600px]:text-[26px]">
            {money(noi)}
          </strong>
        </div>
        <div className="text-right">
          <span className="text-[11px] text-muted">Estimated cap rate</span>
          <strong className="block font-serif text-[31px] font-normal tracking-tight max-[600px]:text-[26px]">
            {cap}
          </strong>
        </div>
      </div>
      <p className="mt-3 text-[11px] leading-normal text-muted">
        Excludes financing, income taxes, acquisition costs and major capital
        expenses. Not a forecast or investment recommendation.
      </p>
    </div>
  );
}
