# Awesome Low Level

A curated collection of resources for learning low-level programming from the ground up, starting with electronics and working toward whichever specialized field ends up catching your interest.

---

## Table of Contents

- [Why We Made This ?](#why-we-made-this-)
- [How to Refer ?](#how-to-refer-)
  - [If You're New to Programming](#if-youre-new-to-programming)
    - [1. Start with Basics](#1-start-with-basics)
    - [2. Build your Computer Science Foundation](#2-build-your-computer-science-foundation)
    - [3. Go Deeper with a Structured Path](#3-go-deeper-with-a-structured-path)
  - [If You Already Know How to Program](#if-you-already-know-how-to-program)
    - [Learn What C Adds](#learn-what-c-adds)
    - [Think Beyond Objects](#think-beyond-objects)
  - [If You Have Some Low-Level Experience](#if-you-have-some-low-level-experience)
- [How to Learn ?](#how-to-learn-)
  - [Project-Based Learning](#project-based-learning)
  - [Using AI Tools](#using-ai-tools)
- [What is Low-Level Programming ?](#what-is-low-level-programming-)
- [Low-Level Programming vs Systems Programming](#low-level-programming-vs-systems-programming)
  - [Where They Overlap](#where-they-overlap)
  - [Why We Stop at Embedded](#why-we-stop-at-embedded)
- [Why Learning C is Important ?](#why-learning-c-is-important-)
  - [What Does C Expect From You ?](#what-does-c-expect-from-you-)
  - [How to Stay Safe in C](#how-to-stay-safe-in-c)
- [C vs C++ in Low-Level Programming](#c-vs-c-in-low-level-programming)
- [Let's Gooo !](#lets-gooo-)
- [Roadmap](#roadmap)
  - [1. Basic Electronics](#1-basic-electronics)
  - [2. Assembly](#2-assembly)
    - [How Much Assembly Do You Need ?](#how-much-assembly-do-you-need-)
    - [Picking an Architecture](#picking-an-architecture)
      - [x86-64](#x86-64)
      - [ARM](#arm)
      - [RISC-V](#risc-v)
    - [Read What the Compiler Writes](#read-what-the-compiler-writes)
  - [3. Computer Fundamentals](#3-computer-fundamentals)
  - [4. C Programming](#4-c-programming)
  - [5. Practice Data Structures & Algorithms](#5-practice-data-structures--algorithms)
  - [6. Build Small Projects](#6-build-small-projects)
  - [7. Learn Modern Low-Level Languages (Optional)](#7-learn-modern-low-level-languages-optional)
    - [Procedural Languages](#procedural-languages)
      - [C++](#c)
      - [Rust](#rust)
      - [Zig](#zig)
      - [Odin](#odin)
      - [C3](#c3)
    - [Non-Procedural Languages](#non-procedural-languages)
      - [Ante](#ante)
      - [Carp](#carp)
      - [Futhark](#futhark)
      - [Forth](#forth)
  - [8. Pick a Specialized Field](#8-pick-a-specialized-field)
    - [Which Field to Pick ?](#which-field-to-pick-)
      - [Following the Language You Like](#following-the-language-you-like)
      - [Following How Close You Want to Be to Hardware](#following-how-close-you-want-to-be-to-hardware)
      - [Following Your Interests](#following-your-interests)
    - [Low-Level Programming Fields](#low-level-programming-fields)
      - [1. Embedded Systems](#1-embedded-systems)
      - [2. Operating Systems Development](#2-operating-systems-development)
      - [3. Compilers & Interpreters](#3-compilers--interpreters)
      - [4. Network Systems Programming](#4-network-systems-programming)
      - [5. Cybersecurity](#5-cybersecurity)
      - [6. GPGPU & Parallel Computing](#6-gpgpu--parallel-computing)
      - [7. Graphics Programming](#7-graphics-programming)
      - [8. Game Engine Development](#8-game-engine-development)
      - [9. Audio Systems Programming](#9-audio-systems-programming)
- [Recommended Creators](#recommended-creators)
- [License](#license)

---

## Why We Made This ?

We made this megathread mainly for complete beginners who want to take their first step into low-level programming. Getting started is confusing when you have no idea what to learn, where to begin, or which topics actually matter, and most of the advice you find online assumes you already know half of it. So we put together a clear path you can follow one step at a time.

We spent a lot of time going through resources and keeping only the ones we think are worth your time. The people behind this guide are passionate about low-level programming and would like more people to get into it. Whether you're brand new or just stuck on what to learn next, we hope this gives you a solid foundation and a better idea of where to go from here.

---

## How to Refer ?

This megathread is not a perfect or complete guide, and we almost certainly missed a few topics and resources along the way. That's fine. Some sections have several resources, and a few even link to other megathreads that go much deeper into a specific topic.

You don't have to read or finish everything here. Everyone learns differently, so pick one or two resources that suit you and stick with them.

So, where should you start ? Pick the description that fits you best:

- **[New to programming](#if-youre-new-to-programming):** start from the very basics.
- **[Already know how to program](#if-you-already-know-how-to-program):** skip the basics and learn what C and low-level programming add.
- **[Have some low-level experience](#if-you-have-some-low-level-experience):** jump straight to the topics you're missing.

Whichever fits you, the rest works the same way: follow the roadmap (or the parts of it you need) at your own pace and build your understanding step by step.

### If You're New to Programming

If you come from a non-CS background and want to learn programming before touching low-level stuff, don't worry about knowing everything up front. Nobody starts out understanding all of this. Learn the basics, build a decent foundation, and move into the lower-level concepts as you get more comfortable.

Pick whatever works for you and take it at your own pace, but we'd suggest going through these roughly in this order:

#### 1. Start with Basics

If you've never programmed before, begin here. It's a beginner-friendly introduction that answers a lot of the questions people usually have when they first get into programming.

- **[r/learnprogramming wiki](https://www.reddit.com/r/learnprogramming/wiki/faq/#wiki_getting_started)**

#### 2. Build your Computer Science Foundation

Once the basics feel comfortable, CS50 is a great next step. It gives you a solid understanding of programming and computer science, and it teaches you how to think through problems step by step.

- **[CS50: Introduction to Computer Science](https://pll.harvard.edu/course/cs50-introduction-computer-science)**

#### 3. Go Deeper with a Structured Path

After CS50 you can pick topics based on what you want to do. If you'd like a complete, structured way to study on your own, OSSU is hard to beat. It's a full computer science curriculum covering programming, math, computer systems, theory, and a lot more.

- **[Open Source Society University (OSSU)](https://github.com/ossu/computer-science)**

Those are enough to get going, but they're far from the only options. Here are a few more worth a look, depending on what you want to learn.

- **[Beej's Guide to Learning Computer Science](https://beej.us/guide/bglcs/)**
- **[CSdiy](https://csdiy.wiki/en/)**
- **[Teach Yourself CS](https://teachyourselfcs.com/)**
- **[Awesome CS](https://github.com/prakhar1989/awesome-courses)**

### If You Already Know How to Program

Maybe you're studying Computer Science, IT, EEE, or some other technical field, maybe you taught yourself programming a while ago, or maybe you work with languages like Python, Java, or C#. Either way, there's no need to start from zero and relearn what a variable is. Good programming fundamentals are a nice head start.

Low-level programming is a different thing, though. You can write plenty of code and still have no real idea what happens underneath, or how the computer actually runs it. Also, knowing programming basics doesn't mean you know C.

#### Learn What C Adds

You probably recognize variables, loops, functions, conditions, and basic data structures from another language, so this code should look familiar:

```c
int age = 20;

if (age >= 18) {
    printf("Adult\n");
}

for (int i = 0; i < 5; i++) {
    printf("%d\n", i);
}
```

What makes C important for low-level programming goes well past this. You'll need to get comfortable with [pointers](https://en.wikipedia.org/wiki/Pointer_(computer_programming)), [memory addresses](https://en.wikipedia.org/wiki/Memory_address), and [manual memory management](https://en.wikipedia.org/wiki/Manual_memory_management):

```c
int *ages = malloc(5 * sizeof(int));

for (int i = 0; i < 5; i++) {
    ages[i] = 18 + i;
}

for (int i = 0; i < 5; i++) {
    if (ages[i] >= 18) {
        printf("Adult\n");
    }
}

free(ages);
```

> **How the code works:** `malloc()` requests `5 * sizeof(int)` bytes from the heap and returns a pointer to the start of that block, which `ages` stores. The memory comes back uninitialized, so the first `for` loop fills it and the second one reads the values back and checks the condition. `free(ages)` returns the block to the allocator. A real program also has to check what `malloc()` returned and never touch `ages` after the `free()`, which is covered in [How to Stay Safe in C](#how-to-stay-safe-in-c).

#### Think Beyond Objects

Low-level programming also asks you to think differently about how a program is structured. In particular, don't lean too hard on object-oriented thinking. Pay attention to how data is stored, how memory is managed, how control flow works, and how your program talks to the hardware underneath. Along the way you'll run into styles that are more [procedural](https://en.wikipedia.org/wiki/Procedural_programming), [function-based](https://en.wikipedia.org/wiki/Functional_programming), or [data-oriented](https://en.wikipedia.org/wiki/Data-driven_programming) than what you're used to.

Here's the same task written in an OOP style in Java and a procedural style in C.

**Java:**
```java
class Player {
    int health;

    void takeDamage(int damage) {
        health -= damage;
    }
}

Player player = new Player();
player.health = 100;

player.takeDamage(20);
```

**C:**
```c
struct Player {
    int health;
};

void take_damage(struct Player *player, int damage) {
    player->health -= damage;
}

int main(void) {
    struct Player player = {100};
    take_damage(&player, 20);
    printf("%d\n", player.health);

    return 0;
}
```

> **Why is C written this way ?** C has no classes or methods. A `struct` groups data, and behavior lives in plain functions that are kept separate from that data. Notice that `take_damage` receives `&player`, the address of the struct. C passes arguments by value, so without the pointer the function would only get a copy, and the original `health` would stay untouched.

This gives you more control over how data is stored, accessed, and changed. Instead of piling up layers of abstraction, you can see exactly what gets passed around, where it lives in memory, and how the different parts of your program touch it.

> None of this means OOP is bad or something to avoid. It's used heavily in C++, especially in game development, graphics, simulations, and large software projects. Just don't treat it as the default answer to every problem.

You don't have to relearn everything from scratch. Focus on the C concepts and computer fundamentals you haven't seen yet, and once you're comfortable with memory, data representation, and program flow, you can look into other programming styles and see where each one makes sense.

### If You Have Some Low-Level Experience

If you've already worked with low-level concepts, skip the beginner parts and spend your time on what you're less familiar with. You don't need to follow the roadmap from the start. Use the table of contents to jump to the topics you want and fill in the gaps.

---

## How to Learn ?

Learning low-level programming is not always easy. At some point you'll be stuck on a bug for hours, confused by a concept, burned out, or wondering why you started this in the first place. That's completely normal, and every programmer has been there. Dealing with hard problems is a big part of becoming a better one.

If you want a more realistic picture of what learning to program looks like, we highly recommend this article:

- **[Teach Yourself Programming in Ten Years](https://www.norvig.com/21-days.html)**: A classic that sets realistic expectations about learning programming and explains why getting good takes time, patience, and steady practice.

### Project-Based Learning

A very common beginner problem is following a tutorial just fine and then having no clue how to build anything alone. If that sounds like you, try learning through projects.

Pick a topic, learn the basics from one of the resources in this guide, and then build something with it. Using what you learned is where most of the real learning happens. For example, if you just learned about linked lists, write one yourself in C. If you're learning about memory allocation, try building a simple memory allocator.

Whenever you can, try to solve the problem yourself before hunting for a tutorial with the exact answer. Documentation is fine for syntax and technical details, but give the problem some thought first. Once you've built something, compare your solution with other people's and see what you can pick up from them.

Watch out for tutorial hell, too. It's very easy to burn hours watching videos, reading articles, and bookmarking resources without writing a single line of code. Tutorials help you understand concepts, but they can't replace hands-on practice.

Stick to the fundamentals, build small projects, and write your own code. Your first attempts will probably not be great, and that's fine. What matters is that you start, make mistakes, and get a little better each time.

### Using AI Tools

AI can be a good learning aid, as long as you treat it as a tool and not a shortcut. When you hit a problem, spend some time on it yourself before asking. Struggling is frustrating, but it's also where a lot of the learning happens.

It works best for explaining concepts, making sense of error messages, pointing out flaws in your reasoning, or nudging you toward a solution. You can also use it like Google for syntax, API details, documentation, and quick explanations.

Try not to ask it to write the entire program or solve the problem from start to finish, because then you only get the answer and skip the understanding. Use AI to support your learning, not to replace the thinking and problem-solving that actually make you a better programmer.

---

## What is Low-Level Programming ?

<p align="center">
  <img width="4139" alt="Untitled-2026-08-25-2028" src="https://github.com/user-attachments/assets/8c9d045b-edb1-46d5-91dd-558e0dd53737" />
</p>

The diagram shows the layers between the programmer and the hardware. At the very bottom sits the hardware itself, the physical circuits that execute instructions. Above it is [machine code](https://en.wikipedia.org/wiki/Machine_code), the binary encoding of the instructions defined by the CPU's instruction set architecture (ISA). Then comes assembly, a readable text form of those same instructions, and above that the programming languages, which compilers or interpreters eventually translate down into machine code. The higher you go, the more hardware detail gets hidden behind abstractions, which makes programming easier but also takes away some of your control over what's happening underneath.

[Low-level programming](https://en.wikipedia.org/wiki/Low-level_programming_language) means working closer to the machine and understanding what really goes on across these layers. Instead of leaning on abstractions, you deal more directly with [memory](https://en.wikipedia.org/wiki/Computer_memory), the [CPU](https://en.wikipedia.org/wiki/Central_processing_unit), and other hardware resources.

That's why people say it's "close to the hardware." Assembly and C are the classic examples, and modern languages like C++, Rust, Zig, and Odin are also widely used for low-level and systems work, each with its own trade-offs between control, safety, and abstraction.

To make "close to the hardware" concrete, compare two ways of adding up numbers. In a high-level language you write one line and the language decides everything else:

```python
total = sum(numbers)
```

In C, you decide where the data lives and how it's walked through, and you can predict almost exactly what the CPU will do:

```c
int total = 0;
for (size_t i = 0; i < count; i++) {
    total += numbers[i];   // one memory read + one add per element
}
```

Neither is "better", they just give you different amounts of control. Low-level programming is about being able to work with that control when you need it.

> Low-level programming shows up wherever performance, efficiency, and hardware control matter. Think operating systems, embedded systems, firmware, device drivers, compilers, game engines, graphics, networking, audio, and other performance-critical software, where programmers often need precise control over memory, hardware, and how the system behaves.

---

## Low-Level Programming vs Systems Programming

A common misconception is that low-level programming and systems programming are the same thing. They're closely related and overlap a lot, but they answer two different questions.

**Low-level programming** answers: *how close is my code to the hardware ?* It's about memory, CPU instructions, registers, pointers, and data representation, basically understanding and controlling what happens underneath the abstractions of higher-level languages.

**[Systems programming](https://en.wikipedia.org/wiki/Systems_programming)** answers: *what kind of software am I building ?* It's software that supports, manages, or provides services for other software. Operating systems, compilers, databases, device drivers, runtimes, networking software, and servers all fall in here.

> A simple way to remember it: low-level describes **how close** your code is to the hardware, systems programming describes **what** you're building.

- **[What is Systems Programming, Really ?](https://willcrichton.net/notes/systems-programming/):** A beginner-friendly article on what systems programming actually means and how it differs from low-level programming.

### Where They Overlap

- **Low-level but not systems:** Hand-tuning a rendering loop for cache usage is very low-level, yet the program is a game or a visualization, not software that other programs depend on.
- **Systems but not low-level:** A database server or a container runtime is systems software, but a large part of it can be written with plenty of abstraction and little hardware knowledge.
- **Both:** A kernel, a driver, or the firmware running a device. It manages resources for other software *and* has to talk to the hardware directly.

Also notice that "low-level" isn't an on/off switch, it's a spectrum. You can be low-level in the way you write one function inside an otherwise high-level program.

### Why We Stop at Embedded

Low-level programming on its own is a massive topic, because almost anything can be made low-level if you push it far enough: a game, a database, a cryptography routine, a video codec, even a web server. To keep this wiki focused, we stay in the overlap from the points above: software that other software depends on, written with direct control over the machine. We call that **low-level systems programming**, and whenever you see "low-level" in this wiki, that's usually what it means.

Embedded systems is the lowest field we cover, and it sits right inside that overlap. Firmware is systems software, because it's the layer that runs the device and everything else on it depends on it. It's also low-level, because you talk to hardware registers, interrupts, and timers directly. A small RTOS is basically a tiny operating system. So embedded counts as low-level *and* systems at the same time.

Going below that, into the territory of **hardware design**, is where we stop. That means digital logic design, hardware description languages like Verilog and VHDL, FPGA and chip design, and CPU microarchitecture design. We leave it out because:

- **It's a different discipline.** It belongs to electrical and computer engineering. You're no longer programming a machine, you're *designing* the machine, with different tools (simulators, synthesis tools, waveforms) and a different way of thinking, since hardware runs in parallel instead of line by line.
- **It's huge by itself.** Each of those topics could fill its own roadmap, and covering them poorly would be worse than not covering them.
- **You don't need it to get started.** To write good low-level software you need to understand how hardware behaves, not how to build it. That's why the electronics section is intentionally small.

> If hardware design interests you, nothing stops you from going there later. The electronics and computer fundamentals sections are a good bridge, and the "Following How Close You Want to Be to Hardware" part of the roadmap points the way.

---

## Why Learning C is Important ?

If you're interested in low-level programming, [C](https://en.wikipedia.org/wiki/C_(programming_language)) is one of the best places to start. It's over 50 years old and still one of the most important and widely used languages in the world.

A few reasons C still matters:

- **C runs almost everywhere**. Tiny microcontrollers, embedded devices, desktop apps, servers, operating systems, you name it. You'll find C on nearly every kind of computer.
- **C is efficient and lightweight**. It maps closely to what the machine actually does and has a tiny runtime, with no garbage collector and no hidden allocations. That makes it easy to predict roughly what code the compiler will generate and how much memory your program uses, which is exactly what you want in performance-critical and resource-limited systems.
- **C has a simple, stable ABI**. An ABI (Application Binary Interface) is the set of rules for how compiled code calls other compiled code, like how arguments are passed and where return values go. Almost every other language can call into C libraries, which is why so many libraries and system interfaces, including the system calls of most operating systems, are exposed as C APIs.
- **C is flexible**. It doesn't force a particular style or paradigm on you, so you can structure your program in whatever way fits the problem, and there are very few kinds of programs that can't be written in it.
- **A huge amount of software is built on C**. Many programming languages, operating systems, databases, compilers, and developer tools are written in C or heavily influenced by it. Even Python, Ruby, PHP, and Perl run on implementations that are mostly written in C or C++. Many modern languages also borrowed ideas, syntax, and design choices straight from it, so learning C helps you understand why a lot of modern language features exist and what's going on behind the scenes in higher-level languages like Python, JavaScript, or Java.

### What Does C Expect From You ?

C also teaches you to be careful. It gives you a lot of power and freedom, and with that comes responsibility, because small mistakes can turn into serious problems if you're not paying attention. You'll run into things like [invalid memory access](https://en.wikipedia.org/wiki/Segmentation_fault), [buffer overflows](https://en.wikipedia.org/wiki/Buffer_overflow), [memory leaks](https://en.wikipedia.org/wiki/Memory_leak), [undefined behavior](https://en.wikipedia.org/wiki/Undefined_behavior), and [pointer related bugs](https://en.wikipedia.org/wiki/Stale_pointer_bug).

Here's a classic example of how easy it is to get this wrong:

```c
int numbers[3] = {10, 20, 30};

for (int i = 0; i <= 3; i++) {   // bug: should be i < 3
    printf("%d\n", numbers[i]);  // numbers[3] is outside the array
}
```

> **What goes wrong:** The array only has indexes 0, 1, and 2, so `numbers[3]` reads memory that doesn't belong to the array. C won't stop you or print an error. That's undefined behavior: the program might print garbage, crash, or seem to work fine today and break tomorrow. Higher-level languages usually catch this and throw an exception, while C trusts you to get it right.

This exact mistake has its own entry in the SEI CERT C Coding Standard, a widely used set of rules for writing safer C. It explains why out-of-bounds access happens and shows compliant fixes:

- **[SEI CERT C: ARR30-C. Do not form or use out-of-bounds pointers or array subscripts](https://cmu-sei.github.io/secure-coding-standards/sei-cert-c-coding-standard/rules/arrays-arr/arr30-c/#ARR30C.Donotformoruseoutofboundspointersorarraysubscripts-ImproperScaling)**

### How to Stay Safe in C

C can't protect you from undefined behavior, so the protection has to come from your habits and tools. Here are the most common ones.

**1. Don't hardcode sizes, and keep the length with the data.** Compute the element count once and use `<`, not `<=`. Use `size_t` for indexes, since it can't go negative.

```c
int numbers[3] = {10, 20, 30};
size_t count = sizeof(numbers) / sizeof(numbers[0]);   // 3, calculated, not typed by hand

for (size_t i = 0; i < count; i++) {
    printf("%d\n", numbers[i]);
}
```

> `sizeof(numbers) / sizeof(numbers[0])` only works on a real array. Once an array is passed to a function it decays into a plain pointer and its size is lost, so `sizeof` would give you the size of the pointer instead. That's why functions that take arrays should also take a length parameter.

**2. Check before you access.** When an index comes from somewhere you don't control (user input, a file, the network), validate it first.

```c
int get_item(const int *arr, size_t len, size_t index, int *out) {
    if (index >= len) {
        return -1;          // report the error instead of reading out of bounds
    }
    *out = arr[index];
    return 0;
}
```

**3. Let the compiler and tools catch what you miss.** Turn on warnings, and run your tests with sanitizers. They add checks at runtime and report the exact line where an out-of-bounds access or other undefined behavior happens.

```bash
gcc -Wall -Wextra -g -fsanitize=address,undefined main.c -o main
```

> `-fsanitize=address` catches out-of-bounds reads and writes, use-after-free, and memory leaks. `-fsanitize=undefined` catches things like signed integer overflow and bad shifts. Valgrind is another good option. These tools slow your program down, so use them while developing and testing, not in the final build.

**4. Avoid the other common sources of undefined behavior.**

- **Uninitialized variables:** always give variables a value before reading them (`int x = 0;`).
- **Use after free:** set a pointer to `NULL` after freeing it (`free(p); p = NULL;`), so a mistake becomes a clean crash instead of silent corruption.
- **Unchecked allocation:** always check that `malloc()` didn't return `NULL`.
- **Signed integer overflow:** it's undefined behavior in C. Check the values before the operation, or use unsigned types when wraparound is what you want.
- **Unbounded string copies:** prefer `snprintf()` over `strcpy()` and `strcat()`, since it never writes past the size you give it.

Learning to avoid these makes you think a lot harder about how memory, data, and system resources are used. In many ways C is a great teacher. It hides less from you than higher-level languages, and mistakes tend to have visible consequences. That can be annoying, but it builds strong debugging skills and better habits.

---

## C vs C++ in Low-Level Programming

Stroustrup explains that modern C and modern C++ are better seen as [sibling languages](https://www.stroustrup.com/siblings_short.pdf#:~:text=C%2B%2B%20is%20a%20descendant%20of%20K%26R%20C.,%2B%20%2B%209%208%20C%208%209) than as one being the newer version of the other. They share a common ancestor in K&R C, but they've grown in different directions since. C++ never simply adopted modern C versions like C99 or C11, which is why the two can behave quite differently even when the code looks almost identical. A classic example is `int *p = malloc(n);`, which is perfectly fine in C but an error in C++, where `void *` doesn't convert to other pointer types implicitly and you need an explicit cast:

```c
// Valid C, but a compile error in C++
int *p = malloc(10 * sizeof(int));
```

```cpp
// What C++ requires (though in real C++ you'd normally use std::vector or new)
int *p = static_cast<int *>(malloc(10 * sizeof(int)));
```

Seeing them as siblings also helps when you're deciding which one to learn. You'll often hear "learn C before C++," especially for low-level work, and the reasoning is that C shows you much more of what's happening under the hood.

- **C** has relatively few abstractions, so you're pushed to understand memory, pointers, strings, and data representation instead of letting language features handle them for you. That makes it a good way to learn how programs really work.
- **C++** gives you many more abstractions and tools, like classes, templates, RAII, and the standard library, which let you build bigger and more complex software without writing everything yourself. The catch is that you can use all of it without fully understanding what's going on underneath. That doesn't make C++ automatically high-level, though. You choose how much abstraction to use, and you can write code that's very close to C when you need direct control.

> **What is RAII ?** Resource Acquisition Is Initialization is a C++ idea where a resource (memory, a file, a lock) is tied to an object's lifetime. When the object goes out of scope, its destructor releases the resource automatically, so you don't have to remember to call `free()` or `close()` yourself.

Both C and C++ are powerful and widely used for low-level work, and neither is better in every situation. So, do you have to learn C before C++ ?

**Not at all**.

If C++ interests you more, it's perfectly fine to start there. You don't need to master C first. Just make sure you understand what C++ is built on, like memory, pointers, data layout, and how programs interact with the system.

Starting with C and moving to C++ later works too. Learning C first can make it easier to see what C++ abstractions are doing behind the scenes, but there's no rule about it, especially if C++ is what you really want to learn.

---

## Let's Gooo !

Now that you have a rough idea of what low-level programming is, it's time to start learning. We're not going to start with building an operating system on day one. We begin with a little electronics, take a first look at assembly, then cover the computer fundamentals, and slowly work our way up from there.

Take your time with the roadmap. Low-level programming is a broad field, and it's normal for some topics to take longer than others. Focus on actually understanding the fundamentals instead of rushing through them.

Each section in the roadmap starts with a short explanation, followed by a list of recommended resources. They're mostly in priority order, so start with the first one and work down the list when you want another explanation or a deeper look. Some sections put a book before the official website, while others start with the official docs, so just follow the order given. Every resource is also tagged **free** or **paid**, so you can see the cost before you click. Plenty of excellent material is free, and paid resources are only listed when they're worth the money.

> One of the most useful skills a programmer can have is finding and understanding information on their own. Tutorials are great, but they shouldn't be your only way of learning. Get comfortable reading documentation, researching topics, trying things in code, and figuring stuff out yourself, because that will help you long after you finish this roadmap.

---

# Roadmap

<p align="center">
  <img width="300" alt="Roadmap" src="https://github.com/user-attachments/assets/e390e835-4b3a-4410-8399-46203d300b8e" />
</p>

## 1. Basic Electronics

You don't need deep knowledge of electronics before learning C or low-level programming. A basic understanding is more than enough.

Nobody expects you to become an electrical engineer here. Get comfortable with voltage and current, [logic gates](https://en.wikipedia.org/wiki/Logic_gate), and how gates combine into [digital circuits](https://en.wikipedia.org/wiki/Electronic_circuit#Digital_circuits). It also helps to understand the difference between combinational circuits, where the output depends only on the current inputs (an adder, for example), and sequential circuits, which hold state in flip-flops and change on a clock signal. Registers and memory are built from the second kind, and a CPU is essentially both kinds wired together, which makes it much easier to see what the machine is really doing underneath.

To see how simple the building blocks are, here's how a 1-bit adder works. It takes two input bits and produces a sum bit and a carry bit using just two gates:

```
 A  B | SUM (A XOR B) | CARRY (A AND B)
------+---------------+----------------
 0  0 |       0       |       0
 0  1 |       1       |       0
 1  0 |       1       |       0
 1  1 |       0       |       1      <- 1 + 1 = 10 in binary
```

Chain a few of these together and you can add multi-bit numbers, which is exactly what the arithmetic unit inside a CPU does.

- **[MIT OpenCourseWare: Circuits & Electronics](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/)** (free)
- **[Nand2Tetris](https://www.nand2tetris.org/)** (free)

## 2. Assembly

Once you've seen how gates and circuits work, the next question is how a CPU gets told what to do with them. [Assembly](https://en.wikipedia.org/wiki/Assembly_language) is the answer. Every CPU family defines an instruction set architecture (ISA), which is the set of instructions, registers, and memory rules that software can use. Assembly is the readable text form of those instructions, the step right above the machine code from the layers diagram earlier. Most assembly instructions map one to one to a machine instruction, although an assembler also gives you labels, directives, macros, and sometimes pseudo-instructions that expand into real ones.

Here's a tiny C function and the x86-64 assembly (Intel syntax) that GCC produces for it with optimization turned on:

```c
int add(int a, int b) {
    return a + b;
}
```

```asm
add:
    lea eax, [rdi + rsi]   ; eax = rdi + rsi (a + b)
    ret                    ; return to the caller
```

> **Reading it:** On Linux, the System V calling convention passes the first two integer arguments in the registers `rdi` and `rsi`, and the return value goes back in `eax`. `lea` is normally used to compute addresses, but compilers also use it as a cheap way to add two registers. One line of C became two instructions, and no function-call machinery is left except the `ret`.

### How Much Assembly Do You Need ?

It depends on where you end up. Some fields, like game engines, graphics, or network programming, don't need much assembly to get started, and you can get pretty far reading it only when you're debugging or chasing performance. Low-level systems work is a different story. Kernels, firmware, compilers, and security research all touch assembly, whether you're writing it, reading what a compiler generated, or tracking down a nasty crash. Since that's what this wiki is about, it comes early in the roadmap. The field sections later on point out where assembly shows up in each one.

You don't need to write big programs in assembly. To begin with, focus on being able to read and write small pieces of it:

- Registers and what they're used for
- Moving data around (loading from and storing to memory)
- Basic arithmetic and logic instructions
- Comparisons and jumps, which is how `if` statements and loops work at this level
- The stack, and how functions are called and return

> **Why isn't this part of Computer Fundamentals ?** Computer fundamentals covers the ideas: how data is represented, how a CPU fetches, decodes, and executes instructions, how memory is organized. Those ideas hold on every machine, and you mostly pick them up by reading and thinking. Assembly is a hands-on skill tied to one specific ISA, with its own syntax, its own tooling (an assembler, a linker, a debugger like GDB), and its own conventions. x86-64, ARM, and RISC-V differ enough that each one needs its own resources, and that doesn't fit inside a fundamentals section.

### Picking an Architecture

Assembly is not portable. Every ISA has its own instructions, registers, and conventions, and even on the same ISA the calling convention can change between operating systems (System V on Linux versus Microsoft x64 on Windows, for example). Pick one to start with instead of trying to learn them all at once. The core ideas carry over, which makes the second one much easier.

If you're not sure which one to pick, here's a quick guide:

- **Regular PC or laptop with an Intel or AMD chip:** go with [x86-64](#x86-64).
- **Apple Silicon Mac, Raspberry Pi, or you're leaning toward embedded systems:** go with [ARM](#arm).
- **You want to see how an instruction set is designed, or you'd rather use a simulator:** go with [RISC-V](#risc-v).

> The easiest choice is usually the architecture of the machine you already own, since you can assemble, run, and debug your programs directly without any extra setup.

#### x86-64

<img width="150" alt="amd64" src="https://github.com/user-attachments/assets/776ec685-843e-4bf9-98e2-3307bc1008f5" />

x86-64 is the 64-bit extension of the x86 line that goes all the way back to the 8086, and it's what runs inside most desktops, laptops, and servers. It's the most common place to start since you probably already own a machine with it, and there's a huge pile of tutorials, books, and tools to go with it. It's a CISC design with variable-length instructions (1 to 15 bytes) and decades of backward compatibility, which is why it can look messy at first. You only need a small part of it to get going. Also keep in mind that there are two assembly syntaxes, Intel and AT&T. The manuals use Intel, while GNU tools default to AT&T unless you switch them, so check which one a resource is using.

```asm
; Intel syntax            ; AT&T syntax (same instruction)
mov eax, 5                movl $5, %eax
add eax, ebx              addl %ebx, %eax
```

> Notice that the operand order is reversed. Intel puts the destination first, AT&T puts it last. This trips up almost every beginner at least once.

- **[Introduction to x86-64](https://github.com/0xAX/asm)** (free)

#### ARM

<img width="150"  alt="ARM_powered_Badge" src="https://github.com/user-attachments/assets/63627fce-eca9-45fa-83d4-d977d9e240dd" />

ARM powers almost every phone and tablet, Apple Silicon Macs, the Raspberry Pi, and most microcontrollers. It's a RISC design with a load/store architecture, meaning arithmetic works on registers only and separate load and store instructions move data to and from memory. AArch64 also uses fixed-width 32-bit instructions and has 31 general-purpose registers, which makes it fairly clean and regular, and many beginners find it easier to read than x86.

```asm
// AArch64: add the value at memory address x0 to register w1
ldr w2, [x0]        // load: read memory into register w2
add w1, w1, w2      // arithmetic only works on registers
```

> ARM comes in more than one flavor. 64-bit ARM (AArch64) is what you find in phones, Macs, and servers, while 32-bit ARM, especially Cortex-M with the Thumb instruction set, is common on microcontrollers. Check which one a resource teaches before you dive in.

- **[ARM Assembly Basics (Azeria Labs)](https://azeria-labs.com/writing-arm-assembly-part-1/)** (free)
- **[Arm Architecture Reference Manual](https://developer.arm.com/documentation/ddi0487/latest)** (free)

#### RISC-V

<img width="150" alt="riscv" src="https://github.com/user-attachments/assets/79a52ba6-45a9-4ef7-8de6-a8fc6652a815"/>

RISC-V is an open instruction set that anyone can implement without paying license fees. It's also a RISC, load/store design, but it's built as a small base plus optional extensions. The base integer ISA (RV32I or RV64I) is tiny, and extensions add things like multiplication and division (M), atomics (A), floating point (F and D), and compressed instructions (C). That modularity is a big part of why it's so pleasant to learn from, and why it shows up in everything from microcontrollers to research CPUs.

> You don't need a RISC-V board to start. Simulators and emulators like QEMU let you run RISC-V programs on your normal computer.

- **[RISCV Learn](https://github.com/riscv/learn)** (free)
- **[Easy RISCV](https://easyriscv.dram.page/)** (free)

### Read What the Compiler Writes

Learn the basics here first, then once you reach C a couple of steps later, come back and write small C programs and compare them with the assembly the compiler produces. You can try it yourself by saving the `add` function from earlier as `add.c`:

```bash
gcc -S -O1 -masm=intel add.c -o add.s   # writes the assembly to add.s
```

> `-S` tells GCC to stop after generating assembly, `-O1` turns on light optimization so the output stays short and readable (at `-O0` it's much noisier), and `-masm=intel` switches x86 output to Intel syntax. That last flag only applies to x86. On an ARM or RISC-V machine, GCC simply writes that architecture's assembly.

Compiler Explorer shows the same thing side by side with your code in the browser. Change the code a bit, watch how the output changes. After a while you'll have a pretty good idea of what the compiler does for you behind the scenes.

- **[Compiler Explorer](https://godbolt.org/)** 

## 3. Computer Fundamentals

With some electronics and assembly behind you, start building a strong base in computer fundamentals. This is one of the most important parts of the roadmap, since a lot of low-level concepts are built on top of it. You've already bumped into things like registers and the ISA in the assembly section, so this is where you learn why they work the way they do.

Learn how data is represented (two's complement for signed integers, IEEE 754 for floating point, endianness, alignment), how the CPU fetches, decodes, and executes instructions, and how memory is organized, from registers and [caches](https://en.wikipedia.org/wiki/Cache_(computing)) down to RAM, storage, and virtual memory. The deeper you go, the more things like binary, [microarchitecture](https://en.wikipedia.org/wiki/Microarchitecture), [ISA](https://en.wikipedia.org/wiki/Instruction_set_architecture), [registers](https://en.wikipedia.org/wiki/Processor_register), and instruction execution will matter.

The better you understand how a computer works inside, the easier it is to see what happens when your code runs. Plenty of confusing low-level concepts start making sense once these fundamentals are in place.

- **[Exploring How Computers Work](https://www.youtube.com/watch?v=QZwneRb-zqA)**
- **[Computer Systems: A Programmer's Perspective](https://www.amazon.com/dp/9332573905/)** (paid)
- **[The Hidden Language of Computer Hardware and Software](https://charlespetzold.com/code/)** (paid)
- **[Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/)** (paid)

## 4. C Programming

<img width="150" alt="c_512x512" src="https://github.com/user-attachments/assets/4b52552b-d591-4bf8-9d59-64f2e86d61cc" />

Once you understand the basics of how computers work, it's time to learn C. Having seen some assembly already, you'll find it easier to picture what a pointer or a stack frame really is. As you go, pay attention to the topics that form the foundation of low-level programming: pointers and pointer arithmetic, arrays, structs (including padding and alignment), memory allocation and the difference between the stack and the heap, data representation and bitwise operations, and undefined behavior (see [What Does C Expect From You ?](#what-does-c-expect-from-you-)).

- **[All Resources of C Language](https://www.c-language.org/resources)** (free)
- **[Beej's Guide to C Programming](https://beej.us/guide/bgc/)** (free)
- **[C FAQ](https://c-faq.com/)** (free)
- **[Dive into Systems](https://diveintosystems.org/book/)** (free)
- **[C Interfaces and Implementations](https://github.com/drh/cii)** (free)

## 5. Practice Data Structures & Algorithms

Once you're comfortable writing programs in C, start learning data structures and algorithms (DSA). They're the tools you use to organize data and solve problems efficiently.

Start with the common data structures like [arrays](https://en.wikipedia.org/wiki/Array_(data_structure)), [linked lists](https://en.wikipedia.org/wiki/Linked_list), [stacks](https://en.wikipedia.org/wiki/Stack_(abstract_data_type)), [queues](https://en.wikipedia.org/wiki/Queue_(abstract_data_type)), [hash tables](https://en.wikipedia.org/wiki/Hash_table), [trees](https://en.wikipedia.org/wiki/Binary_tree), [heaps](https://en.wikipedia.org/wiki/Heap_(data_structure)), and [graphs](https://en.wikipedia.org/wiki/Graph_(abstract_data_type)). Next to them, pick up the key algorithm ideas like [searching](https://en.wikipedia.org/wiki/Search_algorithm), [sorting](https://en.wikipedia.org/wiki/Sorting_algorithm), [recursion](https://en.wikipedia.org/wiki/Recursion_(computer_science)), [traversal techniques](https://en.wikipedia.org/wiki/Tree_traversal), and general problem-solving strategies.

> DSA doesn't depend on any language, so you can learn the core ideas in whatever you like. Since this roadmap is about low-level programming, though, resources that teach it in C will usually serve you better.

- **[MIT 6.006: Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)** (free)
- **[CS3 Data Structures & Algorithms](https://opendsa-server.cs.vt.edu/ODSA/Books/CS3/html/index.html)** (free)
- **[Analysis of Algorithms Lectures](https://www3.cs.stonybrook.edu/~skiena/373/videos/)** (free)
- **[Notes on Data Structures and Programming Techniques](https://cs.yale.edu/homes/aspnes/classes/223/notes.html)** (free)
- **[Algorithms for Competitive Programming](https://cp-algorithms.com/)** (free)
- **[Algorithms Design in C](https://www.ime.usp.br/~pf/algorithms/)** (free)
- **[C DSA interactive Suite](https://github.com/darshan2456/C_DSA_interactive_suite)** (free)
- **[Algorithms (Sedgewick & Wayne)](https://algs4.cs.princeton.edu/home/)** (free)
- **[Algorithm Books](https://github.com/0bprashanthc/algorithm-books/tree/master)** (free)

## 6. Build Small Projects

Once you feel good about C and have some experience with data structures and algorithms, start building small projects of your own. This is where everything you've learned finally comes together.

Reading about concepts is important, but you only really understand them once you use them. Writing your own programs forces you to make decisions, fix errors, and think about memory, data structures, design, and how your code behaves. Don't be afraid to experiment. Try different approaches, break things, fix them, and learn from it, because that's how most programmers get better.

If you're not sure what to build, here are a few ideas that fit this roadmap well:

- **[Project Based Tutorials in C](https://github.com/nCally/Project-Based-Tutorials-in-C)** (free)
- **[AMUNIX : Custom Unix Shell Guide](https://github.com/Cryogenicboom/Amunix/blob/main/docs/Part0.md)** (free)

## 7. Learn Modern Low-Level Languages (Optional)

After you've built a good foundation with C and finished a few projects, you can start exploring other low-level languages. Popular choices are C++, Rust, Zig, and Odin, and each one strikes its own balance between performance, control, safety, and developer experience.

Pick one or two that interest you and learn them alongside C. And if you enjoy C, it's completely fine to stay with it, since it's still one of the most important languages in low-level programming and is widely used in the industry. Other languages can give you a fresh perspective, but you don't need them to become a good low-level programmer.

### Procedural Languages

Procedural languages like C are mostly a list of steps telling the computer exactly what to do. These are the ones closest to the style you'll already know from C.

#### C++

<img width="150" alt="cpp_logo" src="https://github.com/user-attachments/assets/3ed8fce0-cc22-48ae-bde1-3d136f6f4ad1" />

[C++](https://en.wikipedia.org/wiki/C%2B%2B) adds powerful abstraction tools like classes, templates, and RAII to low-level programming while still giving you a lot of control over memory, performance, and hardware details.

> C++ keeps evolving, so many old tutorials, books, and videos teach outdated methods or older versions of the language. If you're starting today, stick to modern C++, meaning standards like C++17, C++20, and C++23, since that's how the language is actually used now.

- **[LearnCpp](https://www.learncpp.com/)** (free)
- **[Programming: Principles and Practice Using C++](https://www.amazon.com/dp/0138308683)** (paid)
- **[A Tour of C++](https://www.amazon.com/dp/0136816487)** (paid)
- **[Cppreference](https://en.cppreference.com/)** (free)
- **[Data-Oriented Design Resources](https://github.com/dbartolini/data-oriented-design)** (free)

#### Rust

<img width="150" alt="rust-logo-512x512" src="https://github.com/user-attachments/assets/86e703e4-ff32-44c2-9e65-4dc8af1093c7" />

[Rust](https://en.wikipedia.org/wiki/Rust_(programming_language)) is built for systems programming. Its ownership and borrowing rules are checked at compile time, which gives you memory safety and data-race freedom without a garbage collector.

- **[The Rust Programming Language](https://doc.rust-lang.org/book/)** (free)
- **[Rustlings](https://github.com/rust-lang/rustlings)** (free)
- **[Exercism Rust Track](https://exercism.org/tracks/rust)** (free)
- **[Learning Rust](https://learning-rust.github.io/)** (free)
- **[This Week in Rust](https://this-week-in-rust.org/)** (free)
- **[Rust by Example](https://doc.rust-lang.org/rust-by-example/)** (free)
- **[Beginner's Series to Rust](https://learn.microsoft.com/en-us/shows/beginners-series-to-rust/)** (free)
- **[The Little Book of Rust Macros](https://veykril.github.io/tlborm/)** (free)
- **[Learn Rust Page](https://www.rust-lang.org/learn)** (free)
- **[Rust FFI Omnibus](https://jakegoulding.com/rust-ffi-omnibus/)** (free)
- **[Rust Cheatsheet](https://cheats.rs/)** (free)
- **[Awesome Rust](https://github.com/rust-unofficial/awesome-rust)** (free)

#### Zig

<img width="150" alt="zig-programming-language-icon" src="https://github.com/user-attachments/assets/fa4257a9-5645-48a2-ae13-6657c2710d0a" />

[Zig](https://en.wikipedia.org/wiki/Zig_(programming_language)) goes for explicit control and predictable behavior, with no hidden control flow and no hidden allocations. It also has compile-time code execution (`comptime`) and can build and link C code directly, so it works well alongside existing C projects.

- **[Zig Language Reference](https://ziglang.org/documentation/master/)** (free)
- **[Ziglings](https://codeberg.org/ziglings/exercises)** (free)
- **[Learning Zig](https://pedropark99.github.io/zig-book/)** (free)
- **[Zig Learn](https://ziglearn.org/)** (free)
- **[Awesome Zig](https://github.com/zigcc/awesome-zig)** (free)

#### Odin

<img width="150" alt="odin" src="https://github.com/user-attachments/assets/0d3d6347-2da6-4545-9a8c-391259d70d93" />

Odin is a systems programming language built around simplicity and data-oriented design. It uses manual memory management with explicit allocators, and it ships with built-in vector and matrix types, which makes it popular for games and graphics work.

- **[Odin Overview](https://odin-lang.org/docs/overview/)** (free)
- **[Odin Demo Program](https://github.com/odin-lang/Odin/blob/master/examples/demo/demo.odin)** (free)
- **[Understanding the Odin Programming Language](https://odinbook.com/)** (paid)
- **[Learn Odin in Y Minutes](https://learnxinyminutes.com/odin/)** (free)
- **[Awesome Odin](https://github.com/jakubtomsu/awesome-odin)** (free)

#### C3

<img width="150" alt="C3" src="https://github.com/user-attachments/assets/795bd5c9-c6be-4f0b-a72e-a6a8adfc49d6" />

C3 is a general-purpose programming language with systems-level performance, that scales from drivers and embedded software to games, desktop applications, servers, and developer tools.

- **[All about C3](https://c3programming.com/)** (free)
- **[Learn & Practice C3](https://github.com/officialmuneebahmad/Learning-Practicing-C3)** (free)

### Non-Procedural Languages

If you're curious about other ways of thinking about programming, you can also try some less common languages like Ante, Carp, Futhark, and Forth. Models like functional or stack-based programming solve problems differently, and they'll show you ideas that look nothing like what you see in C.

#### Ante

A functional systems language inspired by ML, with Rust-inspired memory management.

- **[Ante Lang](https://antelang.org/)**

#### Carp

A LISP made for game development, with Rust-inspired memory management and low-level control.

- **[Carp Lang](https://github.com/carp-lang/Carp)**

#### Futhark

An ML-style functional language for high-performance parallel computing on GPUs, with CUDA, HIP, and OpenCL backends.

- **[Futhark Lang](https://futhark-lang.org/)**

#### Forth

A stack-based language that works well for embedded programming and direct hardware control.

- **[Awesome Forth](https://github.com/lassik/awesome-forth)**

The point of learning extra languages is to deepen your understanding of programming and pick up new ways to think about problems. Someone with strong fundamentals can usually learn a new language quickly when they need to.

## 8. Pick a Specialized Field

By now you should have a solid base in electronics, assembly, computer fundamentals, C, data structures and algorithms, and some hands-on project experience. From here you can start exploring the specific area of low-level programming that interests you most.

There's no rush to specialize. Many beginners jump into advanced topics too early, before the fundamentals are solid, and end up struggling. A strong base makes the specialized topics much easier later on.

> The fields below overlap a lot. A game engine developer touches graphics and audio, a compiler developer touches operating systems, and a security researcher touches almost everything. Think of them as starting points, not boxes.

### Which Field to Pick ?

If you're new to low-level programming, it's hard to tell where to start. There are plenty of specializations, and each one focuses on a different part of computers and software. A good way to narrow it down is to follow what interests you, whether that's a language you enjoy, a field that sounds exciting, or a wish to work closer to the hardware. Start somewhere and adjust as you figure out what you like.

#### Following the Language You Like

An easy way to explore fields is to start from a language you already enjoy. Different areas tend to favor certain languages, and many of them have a few that are basically the industry standard. The languages column in the table above is a good place to start.

> For example, if you enjoy writing C++, you might like Game Engine Development, Graphics Programming, Audio Systems Programming, or GPGPU and Parallel Computing, since C++ is used heavily in those fields. Instead of forcing yourself to pick a specialization first, you can look at where your favorite language is commonly used and explore from there.

#### Following How Close You Want to Be to Hardware

Another way is to think about how much you want to deal with real hardware and electronics.

Some areas need very little electronics knowledge, while others need a deep understanding of digital logic and computer architecture. In general, the closer a field is to the hardware, the more you'll need to know about how electronic systems work.

> For example, Embedded Systems sits much closer to the hardware layer than something like Network Systems Programming, so it usually needs a stronger understanding of electronics. As explained in [Why We Stop at Embedded](#why-we-stop-at-embedded), going even lower, into hardware design itself, is outside the scope of this wiki.

#### Following Your Interests

Frankly, we think this is the least stressful approach for beginners.
You don't need to pick a specialization right away, and you don't need to master every fundamental before starting something fun. If a field catches your eye, start building small projects and learn as you go. Every time you hit a concept you don't understand, that's your chance to learn it.

Your interests will probably change over time anyway, and that's totally normal. Plenty of people start in one area and later find another one they enjoy even more.

You also don't have to lock yourself into one path from day one. Pick something that looks fun, keep building things, and let your interests guide you as you gain experience.

### Low-Level Programming Fields

Here's each field in more detail. They're grouped by theme, not ranked: hardware and operating systems first, then infrastructure and security, then GPU, graphics, and media work.

#### 1. Embedded Systems

Embedded programming means writing software for devices built to do specific jobs, like microcontrollers, robots, car systems, IoT devices, and industrial equipment. Unlike desktop or web development, you'll often work very close to the hardware, where memory, processing power, and energy are all limited.

You'll mostly use C and C++, and Rust is becoming more popular in some projects. You'll work with microcontrollers like STM32, ESP32, AVR, and ARM Cortex-M, and deal with GPIO, hardware registers, interrupts, timers, DMA, and protocols such as UART, SPI, I²C, and CAN.

> Depending on the project, you may also use sensors, motors, displays, wireless modules, and RTOSes like FreeRTOS or Zephyr. Tools like JTAG, SWD, logic analyzers, and oscilloscopes are common for debugging and testing. Assembly (especially ARM) also shows up a lot, in startup code, interrupt handlers, and debugging.

- **[Awesome Embedded](https://github.com/nhivp/Awesome-Embedded)**
- **[Awesome Embedded Linux](https://github.com/fkromer/awesome-embedded-linux)**

---

#### 2. Operating Systems Development

Operating systems development is one of the closest software fields to the hardware. You build the software layer between applications and the machine, which manages the CPU, memory, storage, and devices, and working in it gives you a much deeper understanding of how computers really work.

You'll commonly use C, C++, Rust, and sometimes Assembly. You'll learn about memory management, virtual memory, process and thread scheduling, interrupts, system calls, file systems, device drivers, synchronization, concurrency, and kernel design. You'll also come across architectures like x86-64, ARM, and RISC-V, and concepts like paging, context switching, bootloaders, and hardware abstraction layers.

> Many OS developers study or contribute to projects like Linux, FreeBSD, Windows internals, Minix, or hobby operating systems. For debugging, tools like GDB, QEMU, Bochs, and kernel debuggers are common. Some parts of a kernel, like the bootloader, context switching, and interrupt entry code, can only be written in assembly.

- **[Rust OSDev](https://rust-osdev.com/)**
- **[Awesome OS Dev](https://github.com/devse-org/awesome-osdev)**

---

#### 3. Compilers & Interpreters

Compiler and interpreter development is about understanding what happens behind the scenes when you write and run code. Instead of building apps, you build the tools that read programming languages and turn them into something a computer can run.

You'll learn about lexers, parsers, Abstract Syntax Trees (ASTs), type systems, semantic analysis, Intermediate Representations (IRs), optimizations, and machine code generation, and you'll see how source code passes through several stages before it becomes a program you can run.

> The tech stack often includes languages like C++, Rust, C, OCaml, and Java, along with tools like LLVM, Clang, GCC, MLIR, ANTLR, Flex, and Bison. You may also come across virtual machines, bytecode, JIT compilers, garbage collectors, and CPU architectures like x86-64, ARM, and RISC-V. Knowing assembly is very useful here, since code generation targets it directly.

- **[Awesome Compilers](https://github.com/aalhour/awesome-compilers)**

---

#### 4. Network Systems Programming

Network systems programming is about how computers talk to each other and exchange data over networks. Instead of building websites or user interfaces, you work on the systems underneath that let devices, servers, and apps send, receive, and process data efficiently. It's used in everything from web servers and cloud infrastructure to multiplayer games and distributed systems.

You'll commonly use C, C++, Rust, and Go. You'll work with sockets, TCP/IP, UDP, HTTP, WebSockets, DNS, TLS/SSL, packet transmission, routing, and load balancing, plus systems topics like asynchronous programming, multithreading, concurrency, event loops, epoll, io_uring, and performance tuning.

> The tech stack often includes Linux networking, Nginx, HAProxy, Wireshark, gRPC, Redis, Kafka, and cloud platforms. You'll spend a lot of time analyzing network traffic, handling thousands or even millions of connections, reducing latency, and making sure distributed systems talk to each other reliably.

- **[Awesome Networking](https://github.com/facyber/awesome-networking)**
- **[Awesome Computer Networking](https://github.com/nyquist/awesome-networking)**
- **[Awesome Network Programmability](https://github.com/cisco-ie/awesome-network-programmability)**
- **[Awesome Game Networking](https://github.com/rumaniel/Awesome-Game-Networking)**

---

#### 5. Cybersecurity

Cybersecurity is about protecting computer systems, networks, applications, and data from attacks, vulnerabilities, and unauthorized access. Instead of mainly building features for users, you learn how systems can be secured, how attackers find weaknesses, and how those weaknesses can be found and fixed.

You'll commonly work with Linux, Windows internals, C, C++, Python, Rust, and scripting languages like Bash or PowerShell. Topics include network security, operating system security, cryptography, secure coding, authentication, authorization, malware analysis, reverse engineering, binary exploitation, digital forensics, incident response, and vulnerability assessment.

> The tech stack often includes tools like Wireshark, Nmap, Burp Suite, Metasploit, Ghidra, IDA Pro, Sysinternals, John the Ripper, Hashcat, and different SIEM platforms. You'll also learn about protocols like TCP/IP, DNS, HTTP/HTTPS, and TLS, and how attackers and defenders deal with modern computer systems. Reverse engineering and binary exploitation in particular require you to be comfortable reading assembly.

- **[Pwn College](https://pwn.college/)**
- **[SEED Labs](https://seedsecuritylabs.org/)**
- **[ROP Emporium](https://ropemporium.com/)**
- **[OpenSecurityTraining2](https://opensecuritytraining.info/)**
- **[Awesome Infosec](https://github.com/onlurking/awesome-infosec)**
- **[Awesome List](https://github.com/0xor0ne/awesome-list)**

---

#### 6. GPGPU & Parallel Computing

GPGPU (General-Purpose Computing on Graphics Processing Units) means using GPUs for more than drawing graphics. Instead of rendering images, you use the GPU for large calculations that can be split into thousands or even millions of small tasks running at the same time.

You'll commonly work with CUDA, OpenCL, SYCL, HIP, and C++, and learn about parallel programming, threads, warps, kernels, shared memory, memory bandwidth, vectorized computation, and GPU architecture. The usual hardware is NVIDIA, AMD, and Intel GPUs, often paired with powerful CPUs.

> GPGPU is widely used in scientific computing, physics simulations, machine learning, AI, image processing, financial modeling, and other work that needs a lot of computation. Since GPUs have many small cores running tasks in parallel, they can be much faster than CPUs for certain problems.

- **[Awesome GPGPU](https://github.com/jslee02/awesome-gpgpu)**
- **[Before GPU Engineering](https://before-gpu-engineering.github.io/BEFORE-GPU-ENGINEERING/toc.html)**
- **[Awesome GPU](https://github.com/Jokeren/Awesome-GPU)**

---

#### 7. Graphics Programming

Graphics programming sits between programming, math, and GPU hardware. It covers creating and rendering visual content, from simple 2D graphics to realistic 3D worlds in games, simulations, VR, and visualization software. You'll learn how data turns into pixels on the screen and how GPUs render complex scenes efficiently.

You'll commonly use C++ with graphics APIs like Vulkan, OpenGL, DirectX 12, and sometimes Metal. You'll come across rendering pipelines, vertex transformations, cameras, lighting, textures, materials, shadows, animation, rasterization, and ray tracing, and you'll write shaders in languages like GLSL and HLSL that run directly on the GPU.

> Graphics programming leans heavily on math like linear algebra, vectors, matrices, transformations, and geometry. You'll work closely with GPUs from NVIDIA, AMD, and Intel, and learn how to speed up rendering and use graphics resources well. It's used in game engines, 3D modeling software, VR/AR apps, scientific visualization, CAD software, simulations, and modern user interfaces.

- **[Awesome Graphics Programming](https://gist.github.com/notnotrobby/ceef71527b4f15869133ba7b397912e9)**

---

#### 8. Game Engine Development

Game engine development is one of the broadest areas in low-level programming because it mixes so many fields into one system. Instead of building a whole game, you build the technology games run on. An engine handles graphics, physics, audio, input, memory management, and plenty more, all working together.

You'll mainly work with C++, and sometimes C#, Rust, or scripting languages like Lua. You'll come across rendering, physics, audio, animation, resource management, entity-component systems (ECS), memory allocators, multithreading, scripting, and asset pipelines. Graphics APIs like Vulkan, DirectX, and OpenGL are common, along with math like vectors, matrices, transformations, and collision detection.

> Game engine developers often work with technologies found in engines like Unreal Engine, Unity, Godot, Source Engine, or custom engines. The field also overlaps with graphics programming, audio systems programming, physics simulation, networking, tools development, and performance optimization.

- **[Awesome Game Engine Dev](https://github.com/stevinz/awesome-game-engine-dev)**
- **[Awesome Game Engines](https://github.com/ChessMax/awesome-game-engines)**

---

#### 9. Audio Systems Programming

Audio systems programming is about capturing, processing, and playing sound with software that has to keep up with the real world. Instead of building the buttons and menus of a music app, you work on the engine underneath, the code that keeps the speakers fed with samples on time, mixes many sounds together, applies effects, and talks to the sound hardware through the operating system.

You'll commonly use C, C++, and Rust. You'll learn about digital audio basics like sample rate, bit depth, channels, and buffers, along with latency, real-time programming, digital signal processing (DSP), synthesis, mixing, and resampling. On the system side you'll work with audio APIs like ALSA, JACK, PipeWire, and PulseAudio on Linux, WASAPI and ASIO on Windows, and Core Audio on macOS.

> The tech stack often includes libraries like PortAudio, miniaudio, RtAudio, and SDL, frameworks like JUCE, and plugin formats like VST3, Audio Units, CLAP, and LV2. It also overlaps with game engines, embedded systems like synthesizers and effects pedals, and operating system audio drivers.

- **[Awesome Audio DSP](https://github.com/BillyDM/Awesome-Audio-DSP)**

---

# Recommended Creators

A collection of creators who cover topics related to low-level programming.

> Learn from these creators by watching their videos, following their projects, and studying their code and how they solve problems. Treat them like mentors and learn from their experience.

**#**
- **[3Blue1Brown](https://youtube.com/@3blue1brown)**

**A**
- **[Acerola](https://www.youtube.com/@Acerola_t)**
- **[Artful Bytes](https://www.youtube.com/@artfulbytes)**

**C**
- **[CakeZ](https://www.youtube.com/@Cakez77)**
- **[Charles Cabergs](https://www.youtube.com/@cacharle)**
- **[Code Guild](https://youtube.com/@code-guild)**
- **[Code With Cypert](https://www.youtube.com/@CodeWithCypert)**
- **[Coding Jesus](https://www.youtube.com/@CodingJesus)**
- **[Coding with Tom](https://www.youtube.com/@CodingWithTom-tn7nl)**
- **[Core Dumped](https://youtube.com/@coredumpped)**

**D**
- **[Daniel Hirsch](https://www.youtube.com/@HirschDaniel)**
- **[Dave Churchill](https://www.youtube.com/@DaveChurchill)**
- **[Dave's Garage](https://www.youtube.com/@DavesGarage)**
- **[dustmite](https://www.youtube.com/@dustmite-c)**

**E**
- **[eisfrosch](https://www.youtube.com/@eisfrosch)**

**F**
- **[Freya Holmér](https://www.youtube.com/@FreyaHolmer)**

**G**
- **[gingerBill](https://www.youtube.com/@GingerGames)**

**H**
- **[hoff._world](https://www.youtube.com/@hoff._world)**

**I**
- **[Inigo Quilez](https://www.youtube.com/@InigoQuilez)**

**J**
- **[Jacob Sorber](https://www.youtube.com/@JacobSorber)**
- **[javidx9](https://youtube.com/@javidx9)**
- **[Jonathan Blow Clips](https://www.youtube.com/@JonathanBlowClips)**

**K**
- **[Kay Lack](https://www.youtube.com/@neoeno4242)**

**L**
- **[LaurieWired](https://www.youtube.com/@lauriewired)**
- **[LiveOverflow](https://www.youtube.com/@LiveOverflow)**
- **[Low Level](https://www.youtube.com/@LowLevelTV)**
- **[Low Level Game Dev](https://www.youtube.com/@lowlevelgamedev9330)**

**S**
- **[Sebastian Lague](https://youtube.com/@sebastianlague)**

**T**
- **[TechExplained](https://www.youtube.com/@TechsExplained)**
- **[The Coding Train](https://www.youtube.com/@TheCodingTrain)**
- **[ThePrimeTimeagen](https://www.youtube.com/@ThePrimeTimeagen)**
- **[tokyospliff](https://youtube.com/@tokyospliff)**
- **[Travis Vroman](https://www.youtube.com/@TravisVroman/)**
- **[Tsoding](https://www.youtube.com/@Tsoding)**

**R**
- **[rats159](https://www.youtube.com/@awesome.rats159)**

---

# License

This project is released under the **CC0 1.0 Universal** license, placing the content in the public domain where legally possible.

[![CC0](http://mirrors.creativecommons.org/presskit/buttons/88x31/svg/cc-zero.svg)](https://creativecommons.org/publicdomain/zero/1.0/)