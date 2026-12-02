import Image from "next/image";
import { toNamespacedPath } from "node:path";


export default function Home() {

  console.log(12312)
  let gg: object = {}
  const gg1: {a:number} = { a: 1}
  gg1.a = 2
  gg = {a:1, f: 2}

  const gg2: {[key: string]: number} = {a: 1, f: 2}
  gg2.a = 2
  gg2.f = 3
  gg2.g = 4

  type kk = number
interface Gg {
  a: kk
}

type Gg2 = number

type Gg1 = {
  [k in Gg2]: string
}

type ll = Gg

type lk = {a: number}
type lk1 = keyof lk
const lk11: lk1 = 'a'

 const ll1: ll = {a: 1}
   
  let msg: string = '312312'

  msg = "3232323"


  const f1: (a: number) => number = (a) => a
  const f2 = (a: number) => {
    return a
  }

  const f4: (a: number) => void = (a) => a 

function f3(a: string): string
function f3(a: number): number

function f3(a: string | number): string | number {
  return a
}

f3(1)

interface f5 {
  ff: (a: number) => void
  fff(a: number): void
}
interface f5a {
  (a: number): void
}

type f5c = {
  ff: (a: number) => void
  fff(a: number): void
}

type f5b = (a: number) => void
const f51: f5['ff'] = (a) => {console.log(a)}
const f55: f5['fff'] = (a) => {console.log(a)}
const f54: f5['fff'] = function(a) {console.log(a)}
const f52: f5a = (a) => {console.log(a)}
const f53: f5b = (a) => {console.log(a)}
const f5c1: f5c['ff'] = (a) => {console.log(a)}
const f5c2: f5c = {
  ff: (a: number) => {console.log(a)},
  fff(a: number) {console.log(a)},
}
f51(1)

interface q1 {
  [key: number]: string
  length?: number
  qqqq?: string
}

const q11: q1 = ["1", '3']
const q12:q1 = {
  '1': 'ss22',
  2: '4324'
}
q12.length
const q13: q1['qqqq'] = '323232'
q13.length

const arr: Array<unknown> = []
const arr1: object = {}
arr instanceof Array
arr1 instanceof Array


class A {
  static a: number = 1
  private b: number = 2
  public c: number = 3
  public d: number

  constructor(d: number) {
    this.d = d
  }

 getA() {
  return this.b
 }
}

const FA = new A(5)
console.log(FA.a) // undefined
console.log(FA.b) // 2
console.log(FA.getA()) // 2
console.log(FA.c) // 3


class B extends A {
  constructor(name: number) {
    super(name)
    console.log(super.getA()) // 2 不建议这么用会、，super指向父类就是定义getA的类，等于直接调用父类的getA方法
    console.log(this.getA()) // 2
    console.log(this.getC()) // 4
    console.log(this.c) // 3
    console.log(this.d) // 5
    
  }

  getC () {
    return 4
  }
}

const FB = new B(5)

interface footerIner {
 type: number
}
class footerFuc implements footerIner {
  type: number
  constructor(type: number) {
    this.type = type
  }
}


enum HttpStatus {
  OK = "OK",
  Created = "CREATED",
  BadRequest = "BAD_REQUEST",
  Unauthorized = "UNAUTHORIZED",
  NotFound = "NOT_FOUND"
}
enum HttpStatus1 {
  OK,
  Created,
  BadRequest,
  Unauthorized,
  NotFound
}
console.log(HttpStatus.OK) // OK
console.log(HttpStatus["OK"])  // Ok
console.log(HttpStatus1.OK) // 0
console.log(HttpStatus1[0]) // Ok


function* gen<T>(a: T) {
  yield a
  
}

const identity = <T,>(arg: T): T => {
  return arg;
};

identity({})

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="text-4xl font-bold tracking-tight text-black dark:text-zinc-50">
          我是最大的
        </h1>
        <Image
          className="dark:invert h-5 w-[100px]"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            To get started, edit the{" "}
            <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]">
              page.tsx
            </code>{" "}
            file.
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Looking for a starting point or more instructions? Head over to{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert h-[14px] w-4"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={14}
            />
            Deploy Now
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation312312
          </a>
        </div>
      </main>
    </div>
  );
}
