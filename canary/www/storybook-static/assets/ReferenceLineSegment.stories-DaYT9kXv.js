import{R as e}from"./iframe-Dn-P4C4b.js";import{R as i}from"./zIndexSlice-lclZ4hlZ.js";import{C as n}from"./ComposedChart-sEey8H1Z.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-D8h_QsFy.js";import{X as s}from"./XAxis-CGhu9Dom.js";import{Y as c}from"./YAxis-Cw0I_J2z.js";import{L as d}from"./Line-C_fwvaao.js";import{R as g}from"./ReferenceLine-CCPLPzdr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BVfzFVaj.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DHjjKko5.js";import"./index-zYZ61GKi.js";import"./index-xVvqbyeM.js";import"./RechartsWrapper-CUqIpORd.js";import"./axisSelectors-DiKJVfiZ.js";import"./viewport-BfQ3vbbl.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CJcWazaW.js";import"./index-nWrtEOy6.js";import"./renderedTicksSlice-DhAHgMh4.js";import"./index-GRfQviNQ.js";import"./fillDefinitions-DsmNljdA.js";import"./CartesianChart-Do0H44z-.js";import"./chartDataContext-BYEb4ZS_.js";import"./CategoricalChart-BdziIOr-.js";import"./getTicks-Czf2zrwJ.js";import"./Text-y8OGF28z.js";import"./ZIndexLayer-3ghLatDp.js";import"./CartesianAxis-RdgllVM4.js";import"./tags-1ets24TJ.js";import"./Layer-B1XSgnxX.js";import"./Label-trZnBa1K.js";import"./types-BlV2UogT.js";import"./zoomAnimationRegistry-CHEdjLiE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-hCeup6b1.js";import"./step-DjIZB5xD.js";import"./path-BBMZd4YL.js";import"./useAnimationId-20sPPX_W.js";import"./dataEntryStyles-BhZHNgT7.js";import"./ActivePoints-Y0I4lPY9.js";import"./Dot-D3h2SIeq.js";import"./Symbols-rZ8ibJpX.js";import"./symbol-egdnfj7f.js";import"./activeStyles-0yAqR5mp.js";import"./ErrorBarContext-DppSCOqr.js";import"./SetGraphicalItem-DoHi5NCy.js";import"./useIsDotOffScreen-DFUElhG0.js";import"./ActiveShapeUtils-QEMpW4pw.js";import"./useEffectiveDataKey-C3m_zu8b.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine segment={[{
          x: 'Page A',
          y: 0
        }, {
          x: 'Page E',
          y: 1500
        }]} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,le as __namedExportsOrder,he as default};
