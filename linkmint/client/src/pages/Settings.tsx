import { useEffect, useState } from "react";
import { Link2, Loader2, ShieldCheck, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";

export default function Settings() {
  const [, setLocation] = useLocation();
  const me = trpc.auth.me.useQuery();
  const settings = trpc.ads.settings.useQuery(undefined, { enabled: me.data?.role === "admin" });
  const utils = trpc.useUtils();
  const [enabled, setEnabled] = useState(false); const [countdown, setCountdown] = useState("5"); const [html, setHtml] = useState("");
  useEffect(() => { if (settings.data) { setEnabled(settings.data.enabled); setCountdown(String(settings.data.countdownSeconds)); setHtml(settings.data.placementHtml || ""); } }, [settings.data]);
  const save = trpc.ads.save.useMutation({ onSuccess: () => { void utils.ads.settings.invalidate(); toast.success("Advertisement settings saved"); }, onError: e => toast.error(e.message) });
  if (me.isLoading || (me.data?.role === "admin" && settings.isLoading)) return <main className="page-loading"><Loader2 className="spin"/>Loading settings…</main>;
  if (!me.data || me.data.role !== "admin") return <main className="settings-page"><a href="/" className="back-link"><ArrowLeft size={15}/> Back to LinkMint</a><section className="settings-card"><ShieldCheck/><h1>Owner access required</h1><p>Advertisement placements can only be changed by the project owner or an authorized administrator.</p><Button onClick={()=>setLocation("/")}>Return to dashboard</Button></section></main>;
  return <main className="settings-page"><header className="settings-top"><a className="brand" href="/"><span className="brand-mark"><Link2 size={18}/></span>linkmint</a><a href="/" className="back-link"><ArrowLeft size={15}/> Dashboard</a></header><div className="settings-content"><div className="eyebrow">OWNER CONTROLS</div><h1>Advertisement settings</h1><p className="subheading">Configure an optional placement shown on monetized links. Ads are sandboxed; visitors never need to click them.</p><section className="settings-card"><div className="settings-title"><div><h2>Interstitial placement</h2><p>Only your authorized admin account can edit this code.</p></div><Switch checked={enabled} onCheckedChange={setEnabled}/></div><label className="settings-label">Ad script or HTML placement <span>HTML is treated as trusted input from you and served in a sandboxed frame. Use only code approved by your ad provider.</span><Textarea value={html} onChange={e=>setHtml(e.target.value)} maxLength={20000} rows={12} placeholder="Paste the placement code provided by your advertising network. Leave empty to show no ad." /></label><div className="countdown-setting"><label className="settings-label">Minimum wait (seconds)<span>0–60 seconds. Continue unlocks automatically; ad clicks are never required.</span><Input type="number" min={0} max={60} value={countdown} onChange={e=>setCountdown(e.target.value)} /></label></div><div className="settings-note"><ShieldCheck size={16}/><p>LinkMint does not verify the provider's traffic policies, approval, or reporting API. No impressions, clicks, or earnings are fabricated. Earnings remain unavailable until an actual reporting source is connected.</p></div><div className="settings-actions"><Button variant="outline" onClick={()=>{setHtml("");setEnabled(false);setCountdown("0");}}>Clear settings</Button><Button disabled={save.isPending} onClick={()=>save.mutate({enabled,countdownSeconds:Number(countdown),placementHtml:html})}>{save.isPending&&<Loader2 className="spin" size={15}/>}Save placement</Button></div></section><div className="settings-foot">The ad frame does not share the LinkMint app's origin permissions. Provider pop-up behavior may not work inside the sandbox; follow your network's documented rules.</div></div></main>;
}
