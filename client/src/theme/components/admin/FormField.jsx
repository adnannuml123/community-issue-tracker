
const FormField = ({ icon, label, fieldType, type, name, id, value, error, options, handler, isRequired }) => {
    return (
        <div tabIndex={ "0" } className='w-full relative group border-2 border-zinc-300 p-3 rounded-[13px] duration-300 flex flex-col items-start justify-start focus-within:border-primary-500'>
            <label htmlFor={ name } className='-translate-y-[25px] translate-x-[1px] -mb-5 text-sm whitespace-nowrap font-medium text-secondary-400 bg-white px-[5px] duration-300 group-focus-within:text-primary-500' >{ label } <span className="text-red-600">{ isRequired && `(*)` }</span></label>
            <div className="flex items-center justify-start gap-2 w-full">
                { icon && <span className="text-xl text-secondary-400 group-focus-within:text-primary-500 duration-300">{ icon }</span>}
                {
                    fieldType == 'input' ?
                    <input type={ type } name={ name } id={ id } value={ value } onChange={ handler } className='w-full outline-none border-none text-zinc-700 text-[0.95rem] py-[3px] font-medium' /> :
                    fieldType == 'dropdown' ? 
                    <select name={ name } id={ id } value={ value } defaultValue={0} onChange={ handler } className='w-full outline-none border-none text-zinc-700 text-[0.95rem] py-[3px] font-medium' >
                        <option value="0" disabled >Select { label }</option>
                        {
                            options.map(( opt, index ) => (
                                <option value={ opt._id } key={ index } >{ opt.name }</option>
                            )) 
                        }
                    </select> :
                    fieldType == 'textarea' &&
                    <textarea name={ name } id={ id } value={ value } onChange={ handler } cols="30" rows="5" className='w-full outline-none border-none text-zinc-700 text-[0.95rem] py-[3px] font-medium resize-none'></textarea>
                }
            </div>
            { error && <span className='text-[0.75rem] text-red-600'>{ error }</span> }
        </div>
    )
}

export default FormField