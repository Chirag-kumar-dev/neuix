import{j as S}from"./jsx-runtime-BjG_zV1W.js";var r={primary:"#2563eb",secondaryBg:"#4b5563",outlineBorder:"#2563eb",outlineText:"#1d4ed8",white:"#ffffff"},B={sm:"6px 12px",md:"8px 16px",lg:"12px 24px"},C={sm:"0.875rem",md:"1rem",lg:"1.125rem"};function O({variant:y="primary",size:o="md",children:g,style:x,type:f="button",...b}){const h={display:"inline-flex",alignItems:"center",justifyContent:"center",fontWeight:500,borderRadius:"6px",cursor:"pointer",border:"none",padding:B[o],fontSize:C[o],fontFamily:"system-ui, sans-serif"},v={primary:{backgroundColor:r.primary,color:r.white},secondary:{backgroundColor:r.secondaryBg,color:r.white},outline:{backgroundColor:"transparent",color:r.outlineText,border:`2px solid ${r.outlineBorder}`}};return S.jsx("button",{type:f,style:{...h,...v[y],...x},...b,children:g})}const j={title:"Neuix/Button",component:O,tags:["autodocs"]},e={args:{variant:"primary",children:"Primary"}},n={args:{variant:"secondary",children:"Secondary"}},a={args:{variant:"outline",children:"Outline"}};var t,s,i;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    children: 'Primary'
  }
}`,...(i=(s=e.parameters)==null?void 0:s.docs)==null?void 0:i.source}}};var c,d,m;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    variant: 'secondary',
    children: 'Secondary'
  }
}`,...(m=(d=n.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};var l,u,p;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    variant: 'outline',
    children: 'Outline'
  }
}`,...(p=(u=a.parameters)==null?void 0:u.docs)==null?void 0:p.source}}};const k=["Primary","Secondary","Outline"];export{a as Outline,e as Primary,n as Secondary,k as __namedExportsOrder,j as default};
