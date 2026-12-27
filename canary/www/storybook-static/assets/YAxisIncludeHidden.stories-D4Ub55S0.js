import{r as f,R as e}from"./iframe-Dn-P4C4b.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-Cw0I_J2z.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-lclZ4hlZ.js";import{C as k}from"./ComposedChart-sEey8H1Z.js";import{X as K}from"./XAxis-CGhu9Dom.js";import{L as v}from"./Legend-Dunhos1a.js";import{B as a}from"./Bar-Bqe8r410.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BVfzFVaj.js";import"./get-DkFe6FfX.js";import"./Label-trZnBa1K.js";import"./Text-y8OGF28z.js";import"./ZIndexLayer-3ghLatDp.js";import"./index-zYZ61GKi.js";import"./index-xVvqbyeM.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BfQ3vbbl.js";import"./redux-toolkit.esm-DHjjKko5.js";import"./zoomAnimationRegistry-CHEdjLiE.js";import"./renderedTicksSlice-DhAHgMh4.js";import"./index-CJcWazaW.js";import"./index-nWrtEOy6.js";import"./axisSelectors-DiKJVfiZ.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-RdgllVM4.js";import"./tags-1ets24TJ.js";import"./Layer-B1XSgnxX.js";import"./types-BlV2UogT.js";import"./getTicks-Czf2zrwJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CUqIpORd.js";import"./index-GRfQviNQ.js";import"./fillDefinitions-DsmNljdA.js";import"./CartesianChart-Do0H44z-.js";import"./chartDataContext-BYEb4ZS_.js";import"./CategoricalChart-BdziIOr-.js";import"./Symbols-rZ8ibJpX.js";import"./symbol-egdnfj7f.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BhZHNgT7.js";import"./Rectangle-DwYsxLsJ.js";import"./useAnimationId-20sPPX_W.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-QEMpW4pw.js";import"./tooltipContext-CqYxU0-n.js";import"./ErrorBarContext-DppSCOqr.js";import"./activeRowSelectors-BFiEsH77.js";import"./activeStyles-0yAqR5mp.js";import"./SetGraphicalItem-DoHi5NCy.js";import"./getZIndexFromUnknown-CxXNV4yt.js";import"./useEffectiveDataKey-C3m_zu8b.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Le as __namedExportsOrder,He as default};
