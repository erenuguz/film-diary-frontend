import './AppearanceChoices.css';

function Preview({name,value}) {
    if(name==='theme')return <span className="appearance-preview appearance-preview--theme" data-value={value} aria-hidden="true"><i/><i/><i/></span>;
    if(name==='posterSize'||name==='discoverView'){
        const count=name==='posterSize'?(value==='small'?5:value==='large'?3:4):value==='list'?1:4;
        return <span className="appearance-preview appearance-preview--posters" data-list={name==='discoverView'&&value==='list'} style={{'--preview-columns':count}} aria-hidden="true">{Array.from({length:count*2},(_,i)=><i key={i}/>)}</span>;
    }
    return null;
}
export default function AppearanceChoices({label,name,options,value,onChoose}) {
    return <fieldset className="settings-section__choice">
        <legend>{label}</legend>
        <div className="settings-section__theme-options appearance-choices">
            {options.map(option=><label key={option.value} data-selected={value===option.value}>
                <Preview name={name} value={option.value}/>
                <span>{option.label}</span>
                <input type="radio" name={name} value={option.value} checked={value===option.value} onChange={()=>onChoose(name,option.value)}/>
            </label>)}
        </div>
    </fieldset>;
}
