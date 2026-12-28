importScripts('sql-wasm.js')
const engine=initSqlJs({locateFile:()=> 'sql-wasm.wasm'})
onmessage=async({data:q})=>{
 let db
 try{
 const SQL=await engine
 db=new SQL.Database()
 db.run('CREATE TABLE orders(id INTEGER, country TEXT, product TEXT, month TEXT, sales REAL, units INTEGER)')
 for(let i=0;i<144;i++)db.run('INSERT INTO orders VALUES(?,?,?,?,?,?)',[i+1,['Egypt','Jordan','UAE','Kenya','Morocco','Ghana'][i%6],['Monitor','Mouse','Laptop','Keyboard'][Math.floor(i/6)%4],'2025-'+String(Math.floor(i/12)+1).padStart(2,'0'),100+(i*71+i*i*17)%2300,1+(i*17)%11])
 db.run('PRAGMA query_only=ON')
 if(!/^\s*(select|with)\b/i.test(q))throw Error('Start with SELECT or WITH')
 const stmt=db.prepare(q),columns=stmt.getColumnNames(),rows=[]
 while(rows.length<201&&stmt.step())rows.push(stmt.get().map(x=>x instanceof Uint8Array?'BLOB':typeof x==='string'?x.slice(0,350):x))
 postMessage({columns,rows})
 }catch(e){postMessage({error:e.message})}finally{db?.close()}
}
