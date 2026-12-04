import { Controller } from "@hotwired/stimulus";
import $ from 'jquery';

export default class extends Controller {
    connect() {
        // Modals rendered inside .card elements must be moved to <body>:
        // the theme clips cards with clip-path (chamfered corners), and an
        // ancestor clip-path also clips position:fixed descendants - which
        // slices the modal into a fragment inside the card (issue #42).
        if (this.element.parentElement !== document.body) {
            document.body.appendChild(this.element);
        }

        // clears the forms on a modal when it is closed
        $(this.element).on('hidden.bs.modal', function () {
            $(this).find('form').trigger('reset');
        });
    }
}