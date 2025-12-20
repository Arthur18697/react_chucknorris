import { useEffect, useState } from 'react'


export default function BrowserInfo() {
const [data, setData] = useState(null)


useEffect(() => {
fetch('https://api.apicagent.com/')
.then(res => res.json())
.then(json => setData(json))
}, [])


if (!data) return <p>Carregando...</p>


return (
<div className="card">
<h2>Informações do Navegador</h2>
<p><strong>Browser Family:</strong> {data.browser_family}</p>
<p><strong>Version:</strong> {data.version}</p>
<p><strong>Brand:</strong> {data.brand}</p>
<p><strong>Type:</strong> {data.type}</p>
<p><strong>OS Family:</strong> {data.os_family}</p>
</div>
)
}