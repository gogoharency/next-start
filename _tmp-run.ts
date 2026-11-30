class A2 {
  static a: number = 1
  private b: number = 2
  public c: number = 3
  public d: number
  constructor() {
    this.d = 5
  }
  getA() {
    return this.b
  }
}

class B2 extends A2 {
  constructor() {
    super()
    console.log('this.c =', this.c)
    console.log('this.getA() =', this.getA())
    console.log('(this as any).a =', (this as any).a)
  }
  getParentC(): number {
    return this.c
  }
}

const fb = new B2()
console.log('fb.c =', fb.c, '| fb.getParentC() =', fb.getParentC())
console.log('A2.a =', A2.a, '| B2.a =', (B2 as any).a)
