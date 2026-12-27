import{R as t}from"./iframe-Dn-P4C4b.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Cw0I_J2z.js";import{R as l}from"./zIndexSlice-lclZ4hlZ.js";import{C as x}from"./ComposedChart-sEey8H1Z.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Bqe8r410.js";import{L as a}from"./Line-C_fwvaao.js";import{X as c}from"./XAxis-CGhu9Dom.js";import{T as g}from"./Tooltip-v-B-7d-t.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BVfzFVaj.js";import"./get-DkFe6FfX.js";import"./Label-trZnBa1K.js";import"./Text-y8OGF28z.js";import"./ZIndexLayer-3ghLatDp.js";import"./index-zYZ61GKi.js";import"./index-xVvqbyeM.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BfQ3vbbl.js";import"./redux-toolkit.esm-DHjjKko5.js";import"./zoomAnimationRegistry-CHEdjLiE.js";import"./renderedTicksSlice-DhAHgMh4.js";import"./index-CJcWazaW.js";import"./index-nWrtEOy6.js";import"./axisSelectors-DiKJVfiZ.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-RdgllVM4.js";import"./tags-1ets24TJ.js";import"./Layer-B1XSgnxX.js";import"./types-BlV2UogT.js";import"./getTicks-Czf2zrwJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CUqIpORd.js";import"./index-GRfQviNQ.js";import"./fillDefinitions-DsmNljdA.js";import"./CartesianChart-Do0H44z-.js";import"./chartDataContext-BYEb4ZS_.js";import"./CategoricalChart-BdziIOr-.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BhZHNgT7.js";import"./Rectangle-DwYsxLsJ.js";import"./useAnimationId-20sPPX_W.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-QEMpW4pw.js";import"./tooltipContext-CqYxU0-n.js";import"./ErrorBarContext-DppSCOqr.js";import"./activeRowSelectors-BFiEsH77.js";import"./activeStyles-0yAqR5mp.js";import"./SetGraphicalItem-DoHi5NCy.js";import"./getZIndexFromUnknown-CxXNV4yt.js";import"./useEffectiveDataKey-C3m_zu8b.js";import"./Curve-hCeup6b1.js";import"./step-DjIZB5xD.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Y0I4lPY9.js";import"./Dot-D3h2SIeq.js";import"./Symbols-rZ8ibJpX.js";import"./symbol-egdnfj7f.js";import"./useIsDotOffScreen-DFUElhG0.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BJRqEOM5.js";import"./Sector-Bqxhqs9B.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
