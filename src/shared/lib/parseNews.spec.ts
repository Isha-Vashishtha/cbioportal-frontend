import { assert } from 'chai';
import $ from 'jquery';
import parseNews from './parseNews';

describe('parseNews', () => {
    beforeAll(() => {
        // parseNews uses the global jQuery that the app provides at runtime
        (global as any).$ = $;
    });

    const newsHtml = (imgAttrs: string) =>
        '<div><h2 id="august-14-2026">August 14, 2026</h2>' +
        `<ul><li>New feature<img src="a.png"${imgAttrs}></li></ul></div>`;

    const altOf = (html: string) =>
        $('<div/>')
            .html(parseNews(html))
            .find('img')
            .attr('alt');

    it('adds an empty alt to news images that have no alt attribute', () => {
        assert.equal(altOf(newsHtml('')), '');
    });

    it('replaces the generic "image" alt with an empty alt', () => {
        assert.equal(altOf(newsHtml(' alt="image"')), '');
    });

    it('keeps a meaningful alt text', () => {
        assert.equal(
            altOf(newsHtml(' alt="Oncoprint screenshot"')),
            'Oncoprint screenshot'
        );
    });
});
