import { EventEmitter } from './EventEmitter';

export const obj = {
    count: 0,
    _callback: null,
    subscribe() {
        this._callback = () => {
            this.count += 1;
        };
        EventEmitter.on('click', this._callback);
    },
    unsubscribe() {
        EventEmitter.off('click', this._callback);
    },
};

export const obj1 = {
    first(...args) {
        this.second(...args.reverse());
    },
    second() {},
};
