/**
 * Node 20 compatibility shim for tests: `Promise.withResolvers` arrived in Node 22, but the
 * package floor is Node 20.10 and the tests use the API internally. Source processes that need
 * TypeScript loading add jiti themselves (see coding-agent/test/source-resolver-preload.ts).
 */


interface PromiseWithResolvers {
	withResolvers?<T>(this: PromiseConstructor): {
		promise: Promise<T>;
		resolve: (value: T | PromiseLike<T>) => void;
		reject: (reason?: unknown) => void;
	};
}

const promiseConstructor = Promise as PromiseConstructor & PromiseWithResolvers;
if (typeof promiseConstructor.withResolvers !== "function") {
	promiseConstructor.withResolvers = function <T>(this: PromiseConstructor) {
		let resolve!: (value: T | PromiseLike<T>) => void;
		let reject!: (reason?: unknown) => void;
		const promise = new this<T>((resolvePromise, rejectPromise) => {
			resolve = resolvePromise;
			reject = rejectPromise;
		});
		return { promise, resolve, reject };
	};
}
