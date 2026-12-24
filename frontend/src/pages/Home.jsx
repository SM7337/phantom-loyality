import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../context/authContext"; // adjust to your folder
import { useNotifications } from "../context/useNotifications";
import LoyaltyCard3D from "../components/LoyaltyCard3D";
import "../home-hero.css"; // two-column hero layout (safe to delete to revert)

const fmt = (n) => n.toLocaleString("en-US");
const clamp = (n) => Math.min(Math.max(n, 0), 1);
const four = (a) => [...a, ...a, ...a, ...a];

const FEATURES = [
  [
    "l",
    "Isolation",
    "Tenant isolation",
    "Every query scoped by businessId from the authenticated user, never the URL.",
  ],
  [
    "g",
    "Points",
    "Points engine",
    "floor(amount ÷ unit) × points. Zero and negative purchases rejected, duplicates blocked.",
  ],
  [
    "",
    "Rewards",
    "Safe redemption",
    "Conditional atomic deductions so balances never drop below zero.",
  ],
  [
    "l",
    "Messaging",
    "WhatsApp / SMS",
    "Welcome, purchase and redemption messages with consent and status tracking.",
  ],
  [
    "g",
    "Billing",
    "Polar billing",
    "Sandbox checkout and verified webhooks unlock Premium only when it’s real.",
  ],
  [
    "",
    "Analytics",
    "Live analytics",
    "Sales, points and top customers straight from MongoDB aggregation.",
  ],
];
const SHOPS = [
  ["ABC Supermarket", 10, 120],
  ["Royal Restaurant", 15, 260],
  ["Fashion Lanka", 5, 80],
]; // name, rate, points
const REWARDS = [
  [
    "Free coffee",
    100,
    "M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8zM17 10h1.5a2.5 2.5 0 0 1 0 5H16M8 2.5v3M12 2.5v3",
  ],
  [
    "Rs. 250 discount",
    250,
    "M3 12V4h8l10 10-8 8L3 12zM7.5 7.3a1.2 1.2 0 1 0 .01 0",
  ],
  [
    "Free lunch",
    500,
    "M6 3v7a2 2 0 0 0 4 0V3M8 3v18M17 3c-2.2 1.5-3 4-3 7 0 2 1 3 3 3v8",
  ],
];
const TOP = [
  ["Nimali Perera", 48200],
  ["Kasun Silva", 41750],
  ["Ayesha Fernando", 36900],
  ["Dinesh Jayasuriya", 29300],
  ["Tharushi Wijesinghe", 24100],
];
const PLANS = [
  [
    "Free",
    "$0",
    "Start free",
    ["50 customers", "Points and rewards", "Basic analytics", "-Messaging"],
  ],
  [
    "Premium",
    "10,000",
    "Subscribe",
    [
      "1,000 customers",
      "Points and rewards",
      "WhatsApp or SMS",
      "Advanced analytics",
    ],
  ],
  [
    "Enterprise",
    "CUSTOM",
    "Subscribe",
    [
      "Unlimited customers",
      "Everything in Premium",
      "Multiple branches",
      "Priority support",
    ],
  ],
];
const MANIFESTO =
  "*Redefining how small businesses keep their people. Every purchase earns *points. Every point earns a *reason to return. One platform, four roles, *zero data leaks.".split(
    " ",
  );

// animated number
function useCount(to, ms) {
  const [n, setN] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    const start = from.current,
      t0 = performance.now();
    let id = requestAnimationFrame(function tick(t) {
      const p = clamp((t - t0) / ms);
      from.current = Math.round(start + (to - start) * (1 - (1 - p) ** 3));
      setN(from.current);
      if (p < 1) id = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(id);
  }, [to, ms]);
  return n;
}

const STRENGTH = ["#ff5a5a", "#ff5a5a", "#ffa23a", "#e6e600", "#d4ff00"];

function AuthModal({ mode, setMode, say }) {
  const { signup, login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});
  const [reveal, setReveal] = useState(false);
  const [bad, setBad] = useState(false);
  const box = useRef(null);
  const up = mode === "up";

  const changeMode = (nextMode) => {
    setErrors({});
    setMode(nextMode);
  };

  const close = () => changeMode(null);

  const { password } = form;
  const score = [
    password.length >= 8,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;

  useEffect(() => {
    if (!mode) return;
    const onKey = (e) => e.key === "Escape" && setMode(null);
    addEventListener("keydown", onKey);
    const id = setTimeout(
      () => box.current.querySelector(mode === "up" ? "#fn" : "#fe").focus(),
      350,
    );
    return () => {
      clearTimeout(id);
      removeEventListener("keydown", onKey);
    };
  }, [mode, setMode]);

  const submit = async (e) => {
    e.preventDefault();

    setErrors({});

    const found = {};

    if (up) {
      if (form.confirm !== form.password) {
        found.confirm = "Passwords don’t match";
        setErrors(found);
        setBad(true);
        return setTimeout(() => setBad(false), 400);
      }

      try {
        await signup(form);

        close();
        say("Account created successfully!");

        navigate("/dashboard");
      } catch (err) {
        switch (err.id) {
          case "username":
            found.username = err.error;
            break;
          case "name":
            found.name = err.error;
            break;
          case "email":
            found.email = err.error;
            break;
          case "pw":
            found.password = err.error;
            break;
          case "pn":
            found.phone = err.error;
            break;
        }
        setErrors(found);
        setBad(true);
        return setTimeout(() => setBad(false), 400);
      }
    } else {
      if (!form.email.trim()) {
        found.email = "Email is required";
      }

      if (!/\S+@\S+\.\S+/.test(form.email)) {
        found.email = "Enter a valid email";
      }

      if (!form.password) {
        found.password = "Password is required";
      }

      if (Object.keys(found).length) {
        setErrors(found);
        setBad(true);
        return setTimeout(() => setBad(false), 400);
      }

      try {
        await login(form.email, form.password);
        navigate("/dashboard");
      } catch (err) {
        console.log(err.error);
        say(err.error);
      }
    }
  };

  const field = (key, id, label, props, extra, cls = "") => (
    <div className={`fd ${cls} ${errors[key] ? "er" : ""}`}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        {...props}
      />
      {extra}
      <small>{errors[key]}</small>
    </div>
  );

  return (
    <div
      className={`md ${mode ? "on" : ""}`}
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <div className="bx" ref={box}>
        <div className="sd">
          <h3>{up ? "Join the loop." : "Back in the game."}</h3>
          <p>
            Earn points, unlock rewards and run your whole loyalty programme
            from one place.
          </p>
          <span className="t">360</span>
        </div>
        <form
          className={`fm ${up ? "s" : ""} ${bad ? "shake" : ""}`}
          onSubmit={submit}
          noValidate
        >
          <button
            type="button"
            className="xb"
            onClick={close}
            aria-label="Close"
          >
            ×
          </button>
          <h4>{up ? "Create account" : "Welcome back"}</h4>
          <div className={`sw ${up ? "s" : ""}`}>
            <i />
            <button
              type="button"
              className={up ? "" : "on"}
              onClick={() => changeMode("in")}
            >
              Sign in
            </button>
            <button
              type="button"
              className={up ? "on" : ""}
              onClick={() => changeMode("up")}
            >
              Sign up
            </button>
          </div>
          {up &&
            field(
              "username",
              "un",
              "User name",
              { autoComplete: "username", placeholder: "Username" },
              null,
              "u",
            )}
          {up &&
            field(
              "name",
              "fn",
              "Full name",
              { autoComplete: "name", placeholder: "Your Name" },
              null,
              "u",
            )}
          {field("email", "fe", "Email", {
            type: "email",
            autoComplete: "email",
            placeholder: "you@example.com",
          })}
          {up &&
            field("phone", "fpn", "Phone", {
              type: "number",
              placeholder: "0712345678",
            })}
          {field(
            "password",
            "fp",
            "Password",
            {
              type: reveal ? "text" : "password",
              placeholder: "At least 8 characters",
            },
            <>
              <button
                type="button"
                className="eye"
                onClick={() => setReveal(!reveal)}
              >
                {reveal ? "HIDE" : "SHOW"}
              </button>
              {up && (
                <div className="str u">
                  <i
                    style={{
                      width: score * 25 + "%",
                      background: STRENGTH[score],
                    }}
                  />
                </div>
              )}
            </>,
          )}
          {up &&
            field(
              "confirm",
              "fc",
              "Confirm password",
              {
                type: reveal ? "text" : "password",
                placeholder: "Repeat password",
              },
              null,
              "u",
            )}
          <button className="pillb">{up ? "Create account" : "Sign in"}</button>
        </form>
      </div>
    </div>
  );
}

export default function Home() {
  // const { user, loading, logout } = useContext(AuthContext);
  const { user, loading, logout, getUserData } = useContext(AuthContext);
  const { notify } = useNotifications();
  const navigate = useNavigate();
  // const userName = user?.name || user?.email || "";
  const userName = user?.name || user?.username || "Guest";
  const [businessName, setBusinessName] = useState("");

  useEffect(() => {
    let active = true;

    const loadBusiness = async () => {
      if (!user) {
        setBusinessName("");
        return;
      }

      try {
        const data = await getUserData();

        if (active) {
          setBusinessName(data.businesses?.[0]?.businessName || "");
        }
      } catch (error) {
        console.error("Failed to load business:", error);
      }
    };

    loadBusiness();

    return () => {
      active = false;
    };
  }, [user, getUserData]);

  const root = useRef(null);
  const [load, setLoad] = useState(0);
  const [shop, setShop] = useState(0);
  const [bal, setBal] = useState(SHOPS.map((s) => s[2]));
  const [amt, setAmt] = useState("5000");
  const [shake, setShake] = useState("");
  const [auth, setAuth] = useState(null); // null | 'in' | 'up'

  const [name, rate] = SHOPS[shop];
  const points = bal[shop];
  const a = Number(amt) || 0;
  const earn = a > 0 ? Math.floor(Math.floor(a) / 100) * rate : 0;
  const next = REWARDS.find((r) => r[1] > points);
  const shownBal = useCount(points, 600);
  const heroPts = useCount(load >= 100 ? 737 : 0, 1800);

  const say = notify;
  const wobble = (key) => {
    setShake(key);
    setTimeout(() => setShake(""), 400);
  };

  const buy = () => {
    if (!earn) {
      wobble("amt");
      return say("Rejected: purchase must be above zero");
    }
    setBal(bal.map((v, i) => (i === shop ? v + earn : v)));
    say(`You earned ${earn} points. Balance: ${fmt(points + earn)}`);
  };
  const redeem = (title, cost) => {
    if (points < cost) {
      wobble(title);
      return say("Insufficient points. Balance unchanged");
    }
    setBal(bal.map((v, i) => (i === shop ? v - cost : v)));
    say(`${title} redeemed. Remaining: ${fmt(points - cost)} pts`);
  };

  const openDashboard = () => (user ? navigate("/dashboard") : setAuth("in"));
  const signOut = async () => {
    try {
      await logout();
      say("Signed out");
    } catch {
      say("Sign out failed. Try again");
    }
  };

  // no page scrolling while the loader or popup is open
  useEffect(() => {
    document.body.style.overflow = load < 100 || auth ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [load, auth]);

  // loading screen
  useEffect(() => {
    const id = setInterval(
      () => setLoad((p) => Math.min(100, p + Math.ceil(Math.random() * 9))),
      70,
    );
    return () => clearInterval(id);
  }, []);

  // cursor, scroll effects, reveal on scroll
  // (the card's own tilt / drag / flip now lives inside <LoyaltyCard3D />)
  useEffect(() => {
    const el = root.current,
      $ = (s) => el.querySelector(s),
      $$ = (s) => [...el.querySelectorAll(s)];
    const words = $$(".mani p span"),
      [l1, l2] = $$(".hero h1 span");
    const onScroll = () => {
      const y = scrollY,
        vh = innerHeight;
      l1.style.transform = `translateX(${-y * 0.12}px)`;
      l2.style.transform = `translateX(${y * 0.18}px)`;
      const r = $(".mani p").getBoundingClientRect();
      const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.4));
      words.forEach((w, i) =>
        w.classList.toggle("on", i / words.length < p * 1.05),
      );
      const hs = $(".hs"),
        track = $(".track");
      const q = clamp(-hs.getBoundingClientRect().top / (hs.offsetHeight - vh));
      track.style.transform =
        innerWidth > 860
          ? `translateX(${-q * (track.scrollWidth - innerWidth + 24)}px)`
          : "";
    };
    const onMove = (e) => {
      $("#cur").style.transform =
        `translate(${e.clientX - 9}px,${e.clientY - 9}px)`;
      $("#cur").classList.toggle(
        "h",
        !!e.target.closest("a,button,.cu,.fc,.pc,.rw,.l3d,.l3d-ov"),
      );
    };
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 },
    );
    $$(".rv").forEach((n, i) => {
      n.style.transitionDelay = (i % 3) * 100 + "ms";
      io.observe(n);
    });
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    addEventListener("mousemove", onMove);
    onScroll();
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div id="site" className="hv" ref={root}>
      <div id="ld" className={load >= 100 ? "go" : ""}>
        <div className="n">{load}%</div>
        <h2>
          Load
          <br />
          Loyalty
        </h2>
        <i style={{ width: load + "%" }} />
      </div>
      <div id="cur" />

      <nav>
        <a className="logo" href="#top">
          PHANTOM<b>LOYALTY</b>
        </a>
        <div className="nl">
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#demo">Demo</a>
          {/* <a href="#fame">Hall of fame</a> */}
          <a href="#plans">Plans</a>
        </div>
        {loading ? (
          <div />
        ) : user ? (
          <div className="usr">
            <span>
              <b>{userName}</b>
              <small>{user.businessName || user.role}</small>
            </span>
            <div className="av">{userName[0]?.toUpperCase()}</div>
            <button onClick={openDashboard}>Dashboard</button>
            <button onClick={signOut}>Sign out</button>
          </div>
        ) : (
          <div className="na">
            <button className="pillb o" onClick={() => setAuth("in")}>
              Sign in
            </button>
            <button className="pillb" onClick={() => setAuth("up")}>
              Sign up
            </button>
          </div>
        )}
      </nav>

      <header className="hero" id="top">
        <svg className="badge" viewBox="0 0 150 150">
          <path
            id="cp"
            fill="none"
            d="M75,75 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0"
          />
          <text>
            <textPath href="#cp" textLength="362">
              Earn • Redeem • Repeat • Earn • Redeem • Repeat •
            </textPath>
          </text>
        </svg>

        {/* hold to tilt, tap to open, tap again to flip */}
        <div className="hero-card">
          <LoyaltyCard3D
            name={user ? userName : "Guest Member"}
            business={
              user ? businessName || "Personal Account" : "Phantom Loyalty"
            }
            points={heroPts}
          />
          <p className="hero-hint">
            <span /> Hold to tilt · tap to open
          </p>
        </div>

        <div className="wrap" style={{ width: "100%" }}>
          <h1>
            <span>PHANTOM</span>
            <span className="o">LOYALTY</span>
          </h1>
          <div className="row">
            <div>
              <p className="tag" style={{ marginBottom: 10 }}>
                Multi-tenant SaaS
              </p>
              <p>
                The loyalty platform that makes every <b>purchase</b> a reason
                to <b>come back</b>. Points, rewards, WhatsApp nudges and live
                analytics for every business.
              </p>
              <div className="btns">
                <a className="pillb" href="#demo">
                  Try the demo
                </a>
                <a className="pillb o" href="#plans">
                  See plans
                </a>
              </div>
            </div>
            <span className="tag">Scroll ↓</span>
          </div>
        </div>
      </header>

      <div className="mq">
        <div>
          {four([
            "Earn",
            "Redeem",
            "Repeat",
            "Tenant-safe",
            "Verified webhooks",
          ]).map((w, i) => (
            <span key={i}>{w} ✦</span>
          ))}
        </div>
      </div>

      <section className="mani" id="about">
        <div className="wrap">
          <p>
            {MANIFESTO.map((w, i) => (
              <span key={i} className={w[0] === "*" ? "b" : undefined}>
                {w.replace("*", "")}{" "}
              </span>
            ))}
          </p>
          <span className="sig">Loyalty that loops.</span>
        </div>
      </section>

      <section className="hs" id="features">
        <div className="pin">
          <h2>
            What’s <span style={{ color: "var(--hl)" }}>inside</span>
          </h2>
          <div className="track">
            {FEATURES.map(([c, tag, title, text], i) => (
              <div className={`fc ${c}`} key={title}>
                <small>
                  0{i + 1} · {tag}
                </small>
                <div>
                  <div className="num">0{i + 1}</div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mq r">
        <div>
          {four(["Phantom", "Loyalty", "Points", "Rewards"]).map((w, i) => (
            <span key={i}>{w} ◆</span>
          ))}
        </div>
      </div>

      <section className="lime" id="demo">
        <div className="wrap">
          <h2>
            Earn <span className="o">/ Spend</span>
          </h2>
          <p className="sub">
            Pick a business, ring up a purchase and watch the points land. Then
            spend them.
          </p>
          <div className="demo">
            <div className="pn rv">
              <label>Business</label>
              <div className="tabs">
                {SHOPS.map(([n, r], i) => (
                  <button
                    key={n}
                    className={`tab ${i === shop ? "on" : ""}`}
                    onClick={() => setShop(i)}
                  >
                    {n} · {r}/100
                  </button>
                ))}
              </div>
              <label htmlFor="amt">Purchase amount (Rs.)</label>
              <input
                id="amt"
                type="number"
                min="0"
                value={amt}
                onChange={(e) => setAmt(e.target.value)}
                className={shake === "amt" ? "shake" : ""}
              />
              <div className="calc">
                <span>
                  {a > 0
                    ? `100 LKR = ${rate} PTS`
                    : "Amount must be above zero"}
                </span>
                <b>+{earn} PTS</b>
              </div>
              <button className="pillb" style={{ width: "100%" }} onClick={buy}>
                Record purchase
              </button>
            </div>
            <div className="pn rv">
              <label>Balance · {name}</label>
              <div className="bal">{fmt(shownBal)}</div>
              <div className="bar">
                <i style={{ width: Math.min(points / 5, 100) + "%" }} />
              </div>
              <small>
                {next
                  ? `${next[1] - points} points to your next reward`
                  : "All rewards unlocked"}
              </small>
              {REWARDS.map(([title, cost, icon]) => (
                <div
                  className={`rw ${shake === title ? "shake" : ""}`}
                  key={title}
                >
                  <em>
                    <svg className="i" viewBox="0 0 24 24">
                      <path d={icon} />
                    </svg>
                  </em>
                  <div>
                    <b>{title}</b>
                    <br />
                    <small>{cost} points</small>
                  </div>
                  <button className="pillb" onClick={() => redeem(title, cost)}>
                    Redeem
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* <section className="hof" id="fame">
        <div className="wrap">
          <h2 className="rv">
            Hall <span className="o">of fame</span>
          </h2>
          <div className="cols">
            <div className="rv">
              {TOP.map(([n, total], i) => (
                <div className="cu" key={n}>
                  <span className="r">{i + 1}</span>
                  <span className="n">{n}</span>
                  <b>{fmt(total)} LKR</b>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section> */}

      <section className="pr" id="plans">
        <div className="wrap">
          <h2 className="rv">
            Pick your <span style={{ color: "var(--hl)" }}>plan</span>
          </h2>
          <div className="g3">
            {PLANS.map(([title, price, cta, items], i) => (
              <div className={`pc rv ${i === 1 ? "hot" : ""}`} key={title}>
                <h3>{title}</h3>
                <div className="a">
                  {price}
                  <small>/mo</small>
                </div>
                <ul>
                  {items.map((x) => (
                    <li key={x} className={x[0] === "-" ? "x" : undefined}>
                      {x.replace(/^-/, "")}
                    </li>
                  ))}
                </ul>
                <button
                  className={`pillb ${i ? "" : "o"}`}
                  onClick={() => (!user ? setAuth("up") : openDashboard())}
                >
                  {cta}
                </button>
              </div>
            ))}
          </div>
          <p style={{ color: "var(--mut)", fontSize: 13, marginTop: 18 }}>
            Sandbox pricing, illustrative only. No real payments.
          </p>
        </div>
      </section>

      <footer className="ft">
        <div className="wrap">
          <h2>
            Always bringing <em>them back.</em>
          </h2>
          {/* <div className="su">
            <input
              type="email"
              placeholder="Join the waitlist: your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              className="pillb"
              onClick={() =>
                say(
                  /\S+@\S+\.\S+/.test(email)
                    ? "You’re on the list"
                    : "Enter a valid email",
                )
              }
            >
              Sign up
            </button>
          </div> */}
          <div className="fn">
            <span>
              © 2026 Phantom Loyalty · NIBM NoSQL Hackathon · Synthetic data
              only
            </span>
          </div>
        </div>
      </footer>

      <AuthModal mode={auth} setMode={setAuth} say={say} />
    </div>
  );
}
