import { Router } from "wouter";
import Landing from "./pages/Landing";
import { Logo } from "./components/Logo";
export default function DesignPreview(){
 const go=(path:string)=>{window.location.href=new URL(path,"https://verniq.xyz").href};
 return <Router><div className="dark" style={{background:"#111016",color:"#f5f1fa",minHeight:"100dvh"}}><header style={{position:"sticky",top:0,zIndex:10,background:"#111016f5",borderBottom:"1px solid #ffffff20"}}><div style={{maxWidth:1120,margin:"auto",padding:"12px 18px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10}}><Logo/><span style={{fontSize:11,color:"#b9b1c6"}}>Design preview</span><button onClick={()=>go("/auth#signup")} style={{background:"#c7a5ff",color:"#1a1025",padding:"10px 13px",borderRadius:8,fontSize:13,fontWeight:650}}>Get started</button></div></header><Landing onNavigate={go}/><div style={{padding:"12px 18px",textAlign:"center",fontSize:11,color:"#b9b1c6"}}>Visual preview only. Account, generation and marketplace links open the existing live Verniq product.</div></div></Router>
}
