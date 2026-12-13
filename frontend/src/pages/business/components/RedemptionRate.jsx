// Points redeemed ÷ points issued, as one big number with a progress bar.
export default function RedemptionRate({ issued = 0, redeemed = 0 }) {
  const rate = issued > 0 ? Math.min(100, (redeemed / issued) * 100) : 0;
  const shown = Math.round(rate * 10) / 10;

  return (
    <div className="cd">
      <h3>Redemption rate</h3>
      <small>Points redeemed ÷ points issued</small>

      <div className="big" style={{ marginTop: 28 }}>{shown}%</div>
      <div className="bar" style={{ marginBottom: 14 }}><i style={{ width: rate + "%" }} /></div>
      <p className="mut">
        {redeemed.toLocaleString("en-US")} redeemed of {issued.toLocaleString("en-US")} issued
      </p>
    </div>
  );
}
