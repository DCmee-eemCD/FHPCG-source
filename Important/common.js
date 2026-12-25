/* Euphausia Superba x Gem  Dɛn x C. E. Shannon */

/* Ô code (.fhp-codebox): bỏ nút Show all khi code ngắn hơn ngưỡng gập */
mw.hook( 'wikipage.content' ).add( function ( $content ) {
	var LIMIT = 232; // = max-height 220px của CSS + 12px dung sai

	function check() {
		$content.find( '.fhp-codebox' ).each( function () {
			var content = this.querySelector( '.mw-collapsible-content' );
			if ( !content ) {
				return;
			}
			// scrollHeight = chiều cao thật của code, kể cả phần đang bị gập
			this.classList.toggle( 'fhp-codebox-short', content.scrollHeight <= LIMIT );
		} );
	}

	check();
	$( window ).on( 'load', check ); // đo lại khi font đã tải xong
} );

/* Ghi chú LƯU Ý ở đầu right rail (có chữ in đậm) */
(function () {
  var HTML =
    '<b>LƯU Ý:</b><ul>' +
    '<li><b>Peak docs</b> của wiki chỉ là tài liệu kĩ thuật, làm theo với mục đích khai thác, trục lợi hay gian lận thì <b>wiki sẽ không chịu trách nhiệm</b>.</li>' +
    '<li>Wiki chỉ là một dự án của <b>F Colony Guider™</b> với mục đích giải trí và toàn bộ nội dung chỉ ở <b>vũ trụ giả tưởng riêng</b>, không đại diện cho bất kỳ nhóm hay tổ chức nào.</li>' +
    '<li>Mọi nhân vật, sự kiện và địa điểm trong wiki là <b>hư cấu</b>, nếu có sự tương đồng, đó có thể chỉ là trùng hợp hoặc lấy cảm hứng.</li>' +
    '<li>Mọi nội dung đều được viết với <b>góc nhìn khách quan</b>, không thể hiện quan điểm, phán xét hay bôi nhọ bất kỳ cá nhân hay tổ chức nào, nếu thấy có vấn đề/bị ảnh hưởng, hãy gửi ticket trong server Discord chính thức hoặc liên hệ fanpage Facebook chính thức của wiki.</li>' +
    '</ul>';

  function inject() {
    var wrap = document.querySelector('.page__right-rail > .right-rail-wrapper');
    if (!wrap) return;

    var panel = wrap.firstElementChild;
    if (!panel) return;
    if (panel.querySelector(':scope > .fhp-disclaimer')) return;

    var box = document.createElement('div');
    box.className = 'fhp-disclaimer';
    box.innerHTML = HTML;
    panel.insertBefore(box, panel.firstChild);   /* vào TRONG module đầu */
  }

  inject();
  /* rail load muộn hoặc tự vẽ lại thì chèn lại, sau 10 giây thì dừng */
  var obs = new MutationObserver(inject);
  obs.observe(document.body, { childList: true, subtree: true });
  setTimeout(function () { obs.disconnect(); }, 10000);
})();
