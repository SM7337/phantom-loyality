import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Coffee,
  Gift,
  ShieldCheck,
  Store,
  Ticket,
  Zap,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const businesses = [
  { name: "ABC Supermarket", rate: 1, balance: 120 },
  { name: "Royal Restaurant", rate: 2, balance: 260 },
  { name: "Fashion Lanka", rate: 5, balance: 80 },
];

const rewards = [
  { name: "Free coffee", cost: 100, icon: Coffee },
  { name: "Rs. 250 discount", cost: 250, icon: Gift },
  { name: "Free lunch", cost: 500, icon: Ticket },
];

const customers = [
  ["01", "Nimali Perera", "Rs. 48,200"],
  ["02", "Kasun Silva", "Rs. 41,750"],
  ["03", "Ayesha Fernando", "Rs. 36,900"],
  ["04", "Dinesh Jayasuriya", "Rs. 29,300"],
  ["05", "Tharushi Wijesinghe", "Rs. 24,100"],
];

const weeklySales = [
  ["Mon", 34],
  ["Tue", 48],
  ["Wed", 41],
  ["Thu", 62],
  ["Fri", 85],
  ["Sat", 100],
  ["Sun", 72],
];

const featureCards = [
  {
    label: "01 · Isolation",
    title: "Tenant isolation",
    description:
      "Keep every business workspace separate, secure, and ready to grow.",
    icon: ShieldCheck,
    accent: true,
  },
  {
    label: "02 · Points",
    title: "Points engine",
    description:
      "Make every purchase count with flexible, easy-to-understand rewards.",
    icon: Zap,
  },
  {
    label: "03 · Rewards",
    title: "Rewards that matter",
    description: "Turn points into perks that bring your best customers back.",
    icon: Gift,
  },
  {
    label: "04 · Messaging",
    title: "Stay connected",
    description:
      "Reach members with timely updates about the rewards they care about.",
    icon: BadgeCheck,
    accent: true,
  },
  {
    label: "05 · Business",
    title: "Built for business",
    description:
      "Give your team a simple way to manage customers and loyalty activity.",
    icon: Store,
  },
  {
    label: "06 · Analytics",
    title: "See what works",
    description:
      "Understand customer activity and see how your programme is growing.",
    icon: ArrowRight,
  },
];

function LoyaltyHome() {
  const featureSectionRef = useRef(null);
  const featurePinRef = useRef(null);
  const featureTrackRef = useRef(null);
  const cursorRef = useRef(null);
  const [businessIndex, setBusinessIndex] = useState(0);
  const [amount, setAmount] = useState("5000");
  const [balances, setBalances] = useState(
    businesses.map(({ balance }) => balance),
  );
  const [message, setMessage] = useState("");

  const business = businesses[businessIndex];
  const purchaseAmount = Number(amount) || 0;
  const pointsEarned =
    purchaseAmount > 0 ? Math.floor(purchaseAmount / 100) * business.rate : 0;
  const balance = balances[businessIndex];
  const nextReward = [100, 250, 500].find((cost) => cost > balance);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add(
      "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
      () => {
        const track = featureTrackRef.current;
        const horizontalDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 24);

        gsap.to(track, {
          x: () => -horizontalDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: featureSectionRef.current,
            pin: featurePinRef.current,
            start: "top top",
            end: () => `+=${horizontalDistance()}`,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      },
    );

    return () => media.revert();
  }, []);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;

    const cursor = cursorRef.current;
    const move = (event) => {
      cursor.style.transform = `translate3d(${event.clientX - 9}px, ${event.clientY - 9}px, 0)`;
      cursor.style.opacity = "1";
    };
    const hover = (event) => {
      cursor.classList.toggle(
        "lh-cursor--active",
        Boolean(
          event.target.closest?.(
            "a, button, .lh-feature, .lh-plan, .lh-reward, .lh-tab",
          ),
        ),
      );
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", hover);

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", hover);
    };
  }, []);

  const recordPurchase = () => {
    if (purchaseAmount <= 0) {
      setMessage("Enter an amount above zero to see points earned.");
      return;
    }

    setBalances((current) =>
      current.map((value, index) =>
        index === businessIndex ? value + pointsEarned : value,
      ),
    );
    setMessage(`Demo purchase added ${pointsEarned.toLocaleString()} points.`);
  };

  const redeemReward = (reward) => {
    if (balance < reward.cost) {
      setMessage("Not enough points for that reward yet.");
      return;
    }

    setBalances((current) =>
      current.map((value, index) =>
        index === businessIndex ? value - reward.cost : value,
      ),
    );
    setMessage(`${reward.name} redeemed in the demo.`);
  };

  return (
    <main className="lh-page">
      <div className="lh-cursor" ref={cursorRef} aria-hidden="true" />
      <header className="lh-nav">
        <Link className="lh-logo" to="/" aria-label="Phantom Loyalty home">
          PHANTOM<b>360</b>
        </Link>
        <nav className="lh-nav-links" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#demo">Demo</a>
          <a href="#plans">Plans</a>
        </nav>
        <div className="lh-nav-auth">
          <Link className="lh-button lh-button--outline" to="/login">
            Sign in
          </Link>
          <Link className="lh-button" to="/register">
            Sign up <ArrowUpRight size={15} />
          </Link>
        </div>
      </header>

      <section className="lh-hero" id="top">
        <div className="lh-roundel" aria-hidden="true">
          <svg viewBox="0 0 150 150">
            <defs>
              <path
                id="lh-roundel-path"
                d="M75,75 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0"
              />
            </defs>
            <text>
              <textPath href="#lh-roundel-path">
                EARN • REDEEM • REPEAT • EARN • REDEEM • REPEAT •
              </textPath>
            </text>
          </svg>
          360
        </div>
        <div
          className="lh-member-card"
          aria-label="Loyalty member card preview"
        >
          <small>PHANTOM 360 · MEMBER</small>
          <div className="lh-member-points">1,240 PTS</div>
          <div className="lh-member-name">
            <span>Nimali Perera</span>
            <span>ABC Rewards</span>
          </div>
        </div>
        <div className="lh-wrap lh-hero-inner">
          <h1>
            <span>Phantom</span>
            <span className="lh-outline">Loyalty</span>
          </h1>
          <div className="lh-hero-row">
            <div>
              <p className="lh-kicker">Rewards that bring people back</p>
              <p className="lh-hero-copy">
                Make every <strong>purchase</strong> a reason to return. Build
                lasting connections with a loyalty platform made for local
                businesses and their communities.
              </p>
              <div className="lh-hero-actions">
                <Link className="lh-button" to="/register">
                  Get started <ArrowRight size={16} />
                </Link>
                <a className="lh-button lh-button--outline" href="#demo">
                  Explore the demo
                </a>
              </div>
            </div>
            <a className="lh-tag" href="#about">
              Scroll <ArrowDown size={14} />
            </a>
          </div>
        </div>
      </section>

      <div className="lh-marquee" aria-hidden="true">
        <div className="lh-marquee-track">
          {Array.from({ length: 4 }, (_, index) => (
            <span key={index}>
              Earn ✦ Redeem ✦ Repeat ✦ Tenant-safe ✦ Rewards ✦
            </span>
          ))}
        </div>
      </div>

      <section className="lh-manifesto" id="about">
        <div className="lh-wrap">
          <p>
            Redefining how small businesses keep their people. Every purchase
            earns <strong>points</strong>. Every point gives customers a
            <strong> reason</strong> to return.
          </p>
          <span className="lh-signature">Loyalty that loops.</span>
        </div>
      </section>

      <section
        className="lh-feature-section"
        id="features"
        ref={featureSectionRef}
      >
        <div className="lh-feature-pin" ref={featurePinRef}>
          <h2 className="lh-section-heading">
            What&apos;s <em>inside</em>
          </h2>
          <div className="lh-feature-track" ref={featureTrackRef}>
            {featureCards.map(
              ({ label, title, description, icon: Icon, accent }) => (
                <article
                  className={`lh-feature${accent ? " lh-feature--accent" : ""}`}
                  key={label}
                >
                  <div className="lh-feature-icon">
                    <Icon size={28} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="lh-feature-number">{label.slice(0, 2)}</p>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </article>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="lh-demo-section" id="demo">
        <div className="lh-wrap">
          <h2 className="lh-section-heading">
            Earn <em>/ Spend</em>
          </h2>
          <p className="lh-demo-subtitle">
            Choose a business, add a purchase and watch the points land. Try
            redeeming them for a reward.
          </p>
          <div className="lh-demo-grid">
            <div className="lh-demo-panel">
              <span className="lh-demo-label">Business</span>
              <div className="lh-business-tabs" aria-label="Demo business">
                {businesses.map((item, index) => (
                  <button
                    className="lh-tab"
                    type="button"
                    key={item.name}
                    aria-pressed={businessIndex === index}
                    onClick={() => {
                      setBusinessIndex(index);
                      setMessage("");
                    }}
                  >
                    {item.name} · {item.rate}/100
                  </button>
                ))}
              </div>
              <label className="lh-demo-label" htmlFor="lh-amount">
                Purchase amount (Rs.)
              </label>
              <input
                className="lh-amount"
                id="lh-amount"
                type="number"
                min="0"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
              />
              <div className="lh-calculation">
                <span>
                  {purchaseAmount > 0
                    ? `floor(${purchaseAmount.toLocaleString()} ÷ 100) × ${business.rate}`
                    : "Amount must be above zero"}
                </span>
                <strong>+{pointsEarned.toLocaleString()} PTS</strong>
              </div>
              <button
                className="lh-button"
                type="button"
                onClick={recordPurchase}
              >
                Record demo purchase
              </button>
            </div>

            <div className="lh-demo-panel">
              <span className="lh-demo-label">Balance · {business.name}</span>
              <div className="lh-balance">{balance.toLocaleString()}</div>
              <div
                className="lh-progress"
                role="progressbar"
                aria-label="Progress to next reward"
                aria-valuemin="0"
                aria-valuemax="100"
                aria-valuenow={Math.min(balance / 5, 100)}
              >
                <span style={{ width: `${Math.min(balance / 5, 100)}%` }} />
              </div>
              <small>
                {nextReward
                  ? `${(nextReward - balance).toLocaleString()} points to your next reward`
                  : "All rewards unlocked"}
              </small>
              {rewards.map(({ name, cost, icon: Icon }) => (
                <div className="lh-reward" key={name}>
                  <Icon className="lh-reward-icon" aria-hidden="true" />
                  <span className="lh-reward-info">
                    <strong>{name}</strong>
                    <small>{cost} points</small>
                  </span>
                  <button
                    className="lh-button"
                    type="button"
                    onClick={() => redeemReward({ name, cost })}
                  >
                    Redeem
                  </button>
                </div>
              ))}
              <p className="lh-demo-message" aria-live="polite">
                {message}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="lh-section" id="community">
        <div className="lh-wrap">
          <h2 className="lh-section-heading">
            Hall <em>of fame</em>
          </h2>
          <div className="lh-leaderboard">
            <div>
              {customers.map(([rank, name, total]) => (
                <div className="lh-customer" key={rank}>
                  <span className="lh-customer-rank">{rank}</span>
                  <span className="lh-customer-name">{name}</span>
                  <strong className="lh-customer-total">{total}</strong>
                </div>
              ))}
            </div>
            <div className="lh-chart-card">
              <strong>Weekly sales</strong>
              <span className="lh-demo-label"> · Rs. thousands</span>
              <div className="lh-chart" aria-label="Weekly sales chart">
                {weeklySales.map(([day, value]) => (
                  <div
                    className="lh-chart-bar"
                    key={day}
                    style={{ "--bar-height": `${value}%` }}
                    title={`${day}: ${value}`}
                  >
                    <span>{day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="lh-section lh-plans" id="plans">
        <div className="lh-wrap">
          <h2 className="lh-section-heading">
            Pick your <em>plan</em>
          </h2>
          <div className="lh-plan-grid">
            <article className="lh-plan">
              <h3>Free</h3>
              <p className="lh-plan-price">
                $0<small>/mo</small>
              </p>
              <ul>
                <li>50 customers</li>
                <li>Points and rewards</li>
                <li>Basic analytics</li>
                <li>Get started at no cost</li>
              </ul>
              <Link className="lh-button lh-button--outline" to="/register">
                Start free
              </Link>
            </article>
            <article className="lh-plan lh-plan--featured">
              <h3>Premium</h3>
              <p className="lh-plan-price">
                $9.99<small>/mo</small>
              </p>
              <ul>
                <li>1,000 customers</li>
                <li>Points and rewards</li>
                <li>Customer messaging</li>
                <li>Advanced analytics</li>
              </ul>
              <Link className="lh-button" to="/register">
                Choose premium
              </Link>
            </article>
            <article className="lh-plan">
              <h3>Enterprise</h3>
              <p className="lh-plan-price">
                $29.99<small>/mo</small>
              </p>
              <ul>
                <li>Unlimited customers</li>
                <li>Everything in Premium</li>
                <li>Multiple branches</li>
                <li>Priority support</li>
              </ul>
              <Link className="lh-button lh-button--outline" to="/register">
                Contact us
              </Link>
            </article>
          </div>
          <p className="lh-plan-note">
            Illustrative plans for a demo. No real payments are processed.
          </p>
        </div>
      </section>

      <footer className="lh-footer">
        <div className="lh-wrap">
          <div className="lh-footer-top">
            <h2>
              Always bringing <em>them back.</em>
            </h2>
            <Link className="lh-button" to="/register">
              Join Phantom <ArrowRight size={16} />
            </Link>
          </div>
          <div className="lh-footer-bottom">
            <span>© {new Date().getFullYear()} Phantom Loyalty</span>
            <span>Earn. Collect. Redeem. Ascend.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default LoyaltyHome;
