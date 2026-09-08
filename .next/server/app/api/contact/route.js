(()=>{var a={};a.id=746,a.ids=[746],a.modules={261:a=>{"use strict";a.exports=require("next/dist/shared/lib/router/utils/app-paths")},3295:a=>{"use strict";a.exports=require("next/dist/server/app-render/after-task-async-storage.external.js")},10846:a=>{"use strict";a.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},14985:a=>{"use strict";a.exports=require("dns")},19121:a=>{"use strict";a.exports=require("next/dist/server/app-render/action-async-storage.external.js")},21820:a=>{"use strict";a.exports=require("os")},27910:a=>{"use strict";a.exports=require("stream")},28354:a=>{"use strict";a.exports=require("util")},29021:a=>{"use strict";a.exports=require("fs")},29294:a=>{"use strict";a.exports=require("next/dist/server/app-render/work-async-storage.external.js")},33873:a=>{"use strict";a.exports=require("path")},34631:a=>{"use strict";a.exports=require("tls")},44870:a=>{"use strict";a.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},55511:a=>{"use strict";a.exports=require("crypto")},55591:a=>{"use strict";a.exports=require("https")},56360:(a,b,c)=>{"use strict";c.r(b),c.d(b,{handler:()=>D,patchFetch:()=>C,routeModule:()=>y,serverHooks:()=>B,workAsyncStorage:()=>z,workUnitAsyncStorage:()=>A});var d={};c.r(d),c.d(d,{POST:()=>x});var e=c(95736),f=c(9117),g=c(4044),h=c(39326),i=c(32324),j=c(261),k=c(54290),l=c(85328),m=c(38928),n=c(46595),o=c(3421),p=c(17679),q=c(41681),r=c(63446),s=c(86439),t=c(51356),u=c(10641);let v=c(52731).createTransport({host:process.env.SMTP_HOST,port:Number(process.env.SMTP_PORT)||587,secure:!1,auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASSWORD}});function w(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}async function x(a){try{let{name:b,email:c,phone:d,company:e,service:f,budget:g,timeline:h,message:i}=await a.json();if(!b||!c||!i)return u.NextResponse.json({error:"Name, email, and message are required."},{status:400});let j=w(b),k=w(c),l=d?w(d):"",m=e?w(e):"",n=f?w(f):"",o=g?w(g):"",p=h?w(h):"",q=w(i),r=new Date().toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"Asia/Kolkata"}),s=`
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:'Segoe UI',Arial,sans-serif;">
  <div style="max-width:640px;margin:0 auto;padding:24px 16px;">

    <!-- Header -->
    <div style="background:linear-gradient(135deg,#7c3aed 0%,#a855f7 50%,#ec4899 100%);padding:32px;border-radius:16px 16px 0 0;text-align:center;">
      <h1 style="color:#fff;margin:0;font-size:28px;font-weight:700;letter-spacing:-0.5px;">RYX</h1>
      <p style="color:rgba(255,255,255,0.85);margin:8px 0 0;font-size:14px;">New Project Inquiry Received</p>
      <p style="color:rgba(255,255,255,0.6);margin:4px 0 0;font-size:12px;">${r} IST</p>
    </div>

    <!-- Main Content -->
    <div style="background:#ffffff;padding:0;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 16px 16px;overflow:hidden;">

      <!-- Client Info Section -->
      <div style="padding:28px 32px 20px;">
        <h2 style="margin:0 0 16px;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#7c3aed;">Client Information</h2>

        <table style="width:100%;border-collapse:collapse;">
          <tr>
            <td style="padding:10px 0;color:#6b7280;font-size:13px;width:130px;vertical-align:top;">Full Name</td>
            <td style="padding:10px 0;color:#111827;font-size:15px;font-weight:600;">${j}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;color:#6b7280;font-size:13px;vertical-align:top;">Email</td>
            <td style="padding:10px 0;font-size:15px;"><a href="mailto:${k}" style="color:#7c3aed;text-decoration:none;font-weight:500;">${k}</a></td>
          </tr>
          ${l?`
          <tr>
            <td style="padding:10px 0;color:#6b7280;font-size:13px;vertical-align:top;">Phone</td>
            <td style="padding:10px 0;color:#111827;font-size:15px;"><a href="tel:${l}" style="color:#111827;text-decoration:none;">${l}</a></td>
          </tr>`:""}
          ${m?`
          <tr>
            <td style="padding:10px 0;color:#6b7280;font-size:13px;vertical-align:top;">Company</td>
            <td style="padding:10px 0;color:#111827;font-size:15px;font-weight:500;">${m}</td>
          </tr>`:""}
        </table>
      </div>

      <!-- Divider -->
      <div style="border-top:1px solid #f3f4f6;margin:0 32px;"></div>

      <!-- Project Details Section -->
      <div style="padding:20px 32px;">
        <h2 style="margin:0 0 16px;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#7c3aed;">Project Details</h2>

        ${n||o||p?`
        <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;border-spacing:10px 0;margin:0 -10px 16px;">
          <tr>
            ${n?`
            <td style="background:#f5f3ff;border:1px solid #ede9fe;border-radius:10px;padding:14px 18px;vertical-align:top;">
              <p style="margin:0 0 4px;font-size:11px;color:#6b7280;text-transform:uppercase;letter-spacing:0.8px;font-weight:600;">Service</p>
              <p style="margin:0;font-size:14px;color:#111827;font-weight:600;">${n}</p>
            </td>`:""}
            ${o?`
            <td style="background:#f0fdf4;border:1px solid #dcfce7;border-radius:10px;padding:14px 18px;vertical-align:top;">
              <p style="margin:0 0 4px;font-size:11px;color:#6b7280;text-transform:uppercase;letter-spacing:0.8px;font-weight:600;">Budget</p>
              <p style="margin:0;font-size:14px;color:#111827;font-weight:600;">${o}</p>
            </td>`:""}
            ${p?`
            <td style="background:#eff6ff;border:1px solid #dbeafe;border-radius:10px;padding:14px 18px;vertical-align:top;">
              <p style="margin:0 0 4px;font-size:11px;color:#6b7280;text-transform:uppercase;letter-spacing:0.8px;font-weight:600;">Timeline</p>
              <p style="margin:0;font-size:14px;color:#111827;font-weight:600;">${p}</p>
            </td>`:""}
          </tr>
        </table>`:'<p style="color:#9ca3af;font-size:13px;font-style:italic;margin:0 0 16px;">No service/budget/timeline specified</p>'}
      </div>

      <!-- Divider -->
      <div style="border-top:1px solid #f3f4f6;margin:0 32px;"></div>

      <!-- Message Section -->
      <div style="padding:20px 32px 28px;">
        <h2 style="margin:0 0 12px;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#7c3aed;">Project Description</h2>
        <div style="background:#f9fafb;border:1px solid #f3f4f6;border-radius:10px;padding:18px 20px;">
          <p style="margin:0;font-size:14px;color:#374151;line-height:1.8;white-space:pre-wrap;">${q}</p>
        </div>
      </div>

      <!-- Quick Actions -->
      <div style="background:#f9fafb;padding:20px 32px;border-top:1px solid #f3f4f6;">
        <p style="margin:0 0 12px;font-size:12px;color:#6b7280;font-weight:600;text-transform:uppercase;letter-spacing:0.8px;">Quick Actions</p>
        <div>
          <a href="mailto:${k}" style="display:inline-block;padding:10px 20px;background:#7c3aed;color:#fff;text-decoration:none;border-radius:8px;font-size:13px;font-weight:600;margin-right:8px;">Reply to ${j}</a>
          ${l?`<a href="tel:${l}" style="display:inline-block;padding:10px 20px;background:#111827;color:#fff;text-decoration:none;border-radius:8px;font-size:13px;font-weight:600;">Call ${j}</a>`:""}
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div style="text-align:center;padding:20px 0 0;">
      <p style="margin:0;font-size:11px;color:#9ca3af;">This email was sent from the RYX website contact form</p>
    </div>
  </div>
</body>
</html>`,t=`
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:'Segoe UI',Arial,sans-serif;">
  <div style="max-width:640px;margin:0 auto;padding:24px 16px;">

    <!-- Header -->
    <div style="background:linear-gradient(135deg,#7c3aed 0%,#a855f7 50%,#ec4899 100%);padding:36px 32px;border-radius:16px 16px 0 0;text-align:center;">
      <h1 style="color:#fff;margin:0;font-size:28px;font-weight:700;letter-spacing:-0.5px;">RYX</h1>
      <p style="color:rgba(255,255,255,0.9);margin:12px 0 0;font-size:18px;font-weight:600;">Thanks for reaching out, ${j}!</p>
    </div>

    <!-- Content -->
    <div style="background:#ffffff;padding:32px;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 16px 16px;">

      <p style="color:#374151;font-size:15px;line-height:1.8;margin:0 0 20px;">
        We've received your project inquiry and our team is already reviewing it. You can expect a detailed response within <strong>24 hours</strong>.
      </p>

      <!-- What you submitted -->
      <div style="background:#f9fafb;border:1px solid #f3f4f6;border-radius:12px;padding:20px;margin:0 0 24px;">
        <h3 style="margin:0 0 14px;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;color:#7c3aed;">Your Inquiry Summary</h3>
        <table style="width:100%;border-collapse:collapse;">
          ${n?`<tr><td style="padding:6px 0;color:#6b7280;font-size:13px;width:100px;">Service</td><td style="padding:6px 0;color:#111827;font-size:14px;font-weight:500;">${n}</td></tr>`:""}
          ${o?`<tr><td style="padding:6px 0;color:#6b7280;font-size:13px;">Budget</td><td style="padding:6px 0;color:#111827;font-size:14px;font-weight:500;">${o}</td></tr>`:""}
          ${p?`<tr><td style="padding:6px 0;color:#6b7280;font-size:13px;">Timeline</td><td style="padding:6px 0;color:#111827;font-size:14px;font-weight:500;">${p}</td></tr>`:""}
          <tr><td style="padding:6px 0;color:#6b7280;font-size:13px;vertical-align:top;">Message</td><td style="padding:6px 0;color:#374151;font-size:13px;line-height:1.6;">${q.length>200?q.substring(0,200)+"...":q}</td></tr>
        </table>
      </div>

      <!-- What happens next -->
      <h3 style="margin:0 0 14px;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;color:#7c3aed;">What Happens Next?</h3>

      <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
        <tr>
          <td width="40" style="padding:0 12px 16px 0;vertical-align:top;">
            <div style="width:28px;height:28px;background:#f5f3ff;border:1px solid #ede9fe;border-radius:8px;text-align:center;line-height:28px;font-size:12px;font-weight:700;color:#7c3aed;">1</div>
          </td>
          <td style="padding:0 0 16px 0;vertical-align:top;">
            <p style="margin:0;font-size:14px;color:#111827;font-weight:600;">We review your requirements</p>
            <p style="margin:2px 0 0;font-size:13px;color:#6b7280;">Our team analyzes your project needs and prepares a tailored approach.</p>
          </td>
        </tr>
        <tr>
          <td width="40" style="padding:0 12px 16px 0;vertical-align:top;">
            <div style="width:28px;height:28px;background:#f5f3ff;border:1px solid #ede9fe;border-radius:8px;text-align:center;line-height:28px;font-size:12px;font-weight:700;color:#7c3aed;">2</div>
          </td>
          <td style="padding:0 0 16px 0;vertical-align:top;">
            <p style="margin:0;font-size:14px;color:#111827;font-weight:600;">Free discovery call</p>
            <p style="margin:2px 0 0;font-size:13px;color:#6b7280;">We schedule a call to discuss your vision, goals, and technical requirements.</p>
          </td>
        </tr>
        <tr>
          <td width="40" style="padding:0 12px 24px 0;vertical-align:top;">
            <div style="width:28px;height:28px;background:#f5f3ff;border:1px solid #ede9fe;border-radius:8px;text-align:center;line-height:28px;font-size:12px;font-weight:700;color:#7c3aed;">3</div>
          </td>
          <td style="padding:0 0 24px 0;vertical-align:top;">
            <p style="margin:0;font-size:14px;color:#111827;font-weight:600;">Detailed proposal & timeline</p>
            <p style="margin:2px 0 0;font-size:13px;color:#6b7280;">You receive a comprehensive proposal with scope, timeline, and transparent pricing.</p>
          </td>
        </tr>
      </table>

      <!-- Contact Info -->
      <div style="border-top:1px solid #f3f4f6;padding-top:20px;">
        <p style="margin:0 0 8px;font-size:14px;color:#374151;"><strong>Need to reach us sooner?</strong></p>
        <p style="margin:0;font-size:14px;color:#6b7280;line-height:1.8;">
          Email: <a href="mailto:ryxtechie@gmail.com" style="color:#7c3aed;text-decoration:none;">ryxtechie@gmail.com</a><br>
          Phone: <a href="tel:+919003523067" style="color:#7c3aed;text-decoration:none;">+91 86672 58008</a><br>
          Hours: Mon–Sat, 9am–6pm IST
        </p>
      </div>
    </div>

    <!-- Footer -->
    <div style="text-align:center;padding:24px 0 0;">
      <p style="margin:0 0 4px;font-size:13px;color:#6b7280;font-weight:600;">RYX — Building Digital Products That Matter</p>
      <p style="margin:0;font-size:11px;color:#9ca3af;">You received this because you submitted an inquiry at ryx.dev</p>
    </div>
  </div>
</body>
</html>`;return await v.sendMail({from:`"RYX Website" <${process.env.SMTP_USER}>`,to:process.env.SMTP_USER,replyTo:c,subject:`🔔 New Project Inquiry from ${b}${e?` — ${e}`:""}${f?` [${f}]`:""}`,html:s}),await v.sendMail({from:`"RYX Team" <${process.env.SMTP_USER}>`,to:c,subject:`We received your inquiry, ${b} — RYX`,html:t}),u.NextResponse.json({success:!0,message:"Email sent successfully"})}catch(a){return console.error("Contact email error:",a instanceof Error?a.message:"Unknown error"),u.NextResponse.json({error:"Failed to send email. Please try again."},{status:500})}}let y=new e.AppRouteRouteModule({definition:{kind:f.RouteKind.APP_ROUTE,page:"/api/contact/route",pathname:"/api/contact",filename:"route",bundlePath:"app/api/contact/route"},distDir:".next",relativeProjectDir:"",resolvedPagePath:"/home/development1/Desktop/Ryx/src/app/api/contact/route.ts",nextConfigOutput:"",userland:d}),{workAsyncStorage:z,workUnitAsyncStorage:A,serverHooks:B}=y;function C(){return(0,g.patchFetch)({workAsyncStorage:z,workUnitAsyncStorage:A})}async function D(a,b,c){var d;let e="/api/contact/route";"/index"===e&&(e="/");let g=await y.prepare(a,b,{srcPage:e,multiZoneDraftMode:!1});if(!g)return b.statusCode=400,b.end("Bad Request"),null==c.waitUntil||c.waitUntil.call(c,Promise.resolve()),null;let{buildId:u,params:v,nextConfig:w,isDraftMode:x,prerenderManifest:z,routerServerContext:A,isOnDemandRevalidate:B,revalidateOnlyGenerated:C,resolvedPathname:D}=g,E=(0,j.normalizeAppPath)(e),F=!!(z.dynamicRoutes[E]||z.routes[D]);if(F&&!x){let a=!!z.routes[D],b=z.dynamicRoutes[E];if(b&&!1===b.fallback&&!a)throw new s.NoFallbackError}let G=null;!F||y.isDev||x||(G="/index"===(G=D)?"/":G);let H=!0===y.isDev||!F,I=F&&!H,J=a.method||"GET",K=(0,i.getTracer)(),L=K.getActiveScopeSpan(),M={params:v,prerenderManifest:z,renderOpts:{experimental:{cacheComponents:!!w.experimental.cacheComponents,authInterrupts:!!w.experimental.authInterrupts},supportsDynamicResponse:H,incrementalCache:(0,h.getRequestMeta)(a,"incrementalCache"),cacheLifeProfiles:null==(d=w.experimental)?void 0:d.cacheLife,isRevalidate:I,waitUntil:c.waitUntil,onClose:a=>{b.on("close",a)},onAfterTaskError:void 0,onInstrumentationRequestError:(b,c,d)=>y.onRequestError(a,b,d,A)},sharedContext:{buildId:u}},N=new k.NodeNextRequest(a),O=new k.NodeNextResponse(b),P=l.NextRequestAdapter.fromNodeNextRequest(N,(0,l.signalFromNodeResponse)(b));try{let d=async c=>y.handle(P,M).finally(()=>{if(!c)return;c.setAttributes({"http.status_code":b.statusCode,"next.rsc":!1});let d=K.getRootSpanAttributes();if(!d)return;if(d.get("next.span_type")!==m.BaseServerSpan.handleRequest)return void console.warn(`Unexpected root span type '${d.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`);let e=d.get("next.route");if(e){let a=`${J} ${e}`;c.setAttributes({"next.route":e,"http.route":e,"next.span_name":a}),c.updateName(a)}else c.updateName(`${J} ${a.url}`)}),g=async g=>{var i,j;let k=async({previousCacheEntry:f})=>{try{if(!(0,h.getRequestMeta)(a,"minimalMode")&&B&&C&&!f)return b.statusCode=404,b.setHeader("x-nextjs-cache","REVALIDATED"),b.end("This page could not be found"),null;let e=await d(g);a.fetchMetrics=M.renderOpts.fetchMetrics;let i=M.renderOpts.pendingWaitUntil;i&&c.waitUntil&&(c.waitUntil(i),i=void 0);let j=M.renderOpts.collectedTags;if(!F)return await (0,o.I)(N,O,e,M.renderOpts.pendingWaitUntil),null;{let a=await e.blob(),b=(0,p.toNodeOutgoingHttpHeaders)(e.headers);j&&(b[r.NEXT_CACHE_TAGS_HEADER]=j),!b["content-type"]&&a.type&&(b["content-type"]=a.type);let c=void 0!==M.renderOpts.collectedRevalidate&&!(M.renderOpts.collectedRevalidate>=r.INFINITE_CACHE)&&M.renderOpts.collectedRevalidate,d=void 0===M.renderOpts.collectedExpire||M.renderOpts.collectedExpire>=r.INFINITE_CACHE?void 0:M.renderOpts.collectedExpire;return{value:{kind:t.CachedRouteKind.APP_ROUTE,status:e.status,body:Buffer.from(await a.arrayBuffer()),headers:b},cacheControl:{revalidate:c,expire:d}}}}catch(b){throw(null==f?void 0:f.isStale)&&await y.onRequestError(a,b,{routerKind:"App Router",routePath:e,routeType:"route",revalidateReason:(0,n.c)({isRevalidate:I,isOnDemandRevalidate:B})},A),b}},l=await y.handleResponse({req:a,nextConfig:w,cacheKey:G,routeKind:f.RouteKind.APP_ROUTE,isFallback:!1,prerenderManifest:z,isRoutePPREnabled:!1,isOnDemandRevalidate:B,revalidateOnlyGenerated:C,responseGenerator:k,waitUntil:c.waitUntil});if(!F)return null;if((null==l||null==(i=l.value)?void 0:i.kind)!==t.CachedRouteKind.APP_ROUTE)throw Object.defineProperty(Error(`Invariant: app-route received invalid cache entry ${null==l||null==(j=l.value)?void 0:j.kind}`),"__NEXT_ERROR_CODE",{value:"E701",enumerable:!1,configurable:!0});(0,h.getRequestMeta)(a,"minimalMode")||b.setHeader("x-nextjs-cache",B?"REVALIDATED":l.isMiss?"MISS":l.isStale?"STALE":"HIT"),x&&b.setHeader("Cache-Control","private, no-cache, no-store, max-age=0, must-revalidate");let m=(0,p.fromNodeOutgoingHttpHeaders)(l.value.headers);return(0,h.getRequestMeta)(a,"minimalMode")&&F||m.delete(r.NEXT_CACHE_TAGS_HEADER),!l.cacheControl||b.getHeader("Cache-Control")||m.get("Cache-Control")||m.set("Cache-Control",(0,q.getCacheControlHeader)(l.cacheControl)),await (0,o.I)(N,O,new Response(l.value.body,{headers:m,status:l.value.status||200})),null};L?await g(L):await K.withPropagatedContext(a.headers,()=>K.trace(m.BaseServerSpan.handleRequest,{spanName:`${J} ${a.url}`,kind:i.SpanKind.SERVER,attributes:{"http.method":J,"http.target":a.url}},g))}catch(b){if(b instanceof s.NoFallbackError||await y.onRequestError(a,b,{routerKind:"App Router",routePath:E,routeType:"route",revalidateReason:(0,n.c)({isRevalidate:I,isOnDemandRevalidate:B})}),F)throw b;return await (0,o.I)(N,O,new Response(null,{status:500})),null}}},63033:a=>{"use strict";a.exports=require("next/dist/server/app-render/work-unit-async-storage.external.js")},74075:a=>{"use strict";a.exports=require("zlib")},78335:()=>{},79551:a=>{"use strict";a.exports=require("url")},79646:a=>{"use strict";a.exports=require("child_process")},81630:a=>{"use strict";a.exports=require("http")},86439:a=>{"use strict";a.exports=require("next/dist/shared/lib/no-fallback-error.external")},91645:a=>{"use strict";a.exports=require("net")},94735:a=>{"use strict";a.exports=require("events")},96487:()=>{}};var b=require("../../../webpack-runtime.js");b.C(a);var c=b.X(0,[331,692,112],()=>b(b.s=56360));module.exports=c})();