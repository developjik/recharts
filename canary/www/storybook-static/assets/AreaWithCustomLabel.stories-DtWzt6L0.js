import{R as r}from"./iframe-Dn-P4C4b.js";import{R as c}from"./zIndexSlice-lclZ4hlZ.js";import{C as d}from"./ComposedChart-sEey8H1Z.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-ChD5cf2z.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BVfzFVaj.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DHjjKko5.js";import"./index-zYZ61GKi.js";import"./index-xVvqbyeM.js";import"./RechartsWrapper-CUqIpORd.js";import"./axisSelectors-DiKJVfiZ.js";import"./viewport-BfQ3vbbl.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CJcWazaW.js";import"./index-nWrtEOy6.js";import"./renderedTicksSlice-DhAHgMh4.js";import"./index-GRfQviNQ.js";import"./fillDefinitions-DsmNljdA.js";import"./CartesianChart-Do0H44z-.js";import"./chartDataContext-BYEb4ZS_.js";import"./CategoricalChart-BdziIOr-.js";import"./once-Cymp7K-m.js";import"./Layer-B1XSgnxX.js";import"./dataEntryStyles-BhZHNgT7.js";import"./Label-trZnBa1K.js";import"./Text-y8OGF28z.js";import"./ZIndexLayer-3ghLatDp.js";import"./ActivePoints-Y0I4lPY9.js";import"./Dot-D3h2SIeq.js";import"./types-BlV2UogT.js";import"./Symbols-rZ8ibJpX.js";import"./symbol-egdnfj7f.js";import"./path-BBMZd4YL.js";import"./activeStyles-0yAqR5mp.js";import"./useAnimationId-20sPPX_W.js";import"./SetGraphicalItem-DoHi5NCy.js";import"./useIsDotOffScreen-DFUElhG0.js";import"./zoomAnimationRegistry-CHEdjLiE.js";import"./ActiveShapeUtils-QEMpW4pw.js";import"./Curve-hCeup6b1.js";import"./step-DjIZB5xD.js";import"./useEffectiveDataKey-C3m_zu8b.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <Area dataKey="y" isAnimationActive={false} label={renderLabel} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,st as __namedExportsOrder,pt as default};
