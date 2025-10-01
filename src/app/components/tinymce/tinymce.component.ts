import {Component, EventEmitter, Input, Output, Inject} from '@angular/core';
import { EventObj } from '@tinymce/tinymce-angular/editor/Events';
import tinymce, { RawEditorOptions, Editor } from 'tinymce';

declare var $: any;
declare global {
  interface Window {
    tinymce: any;
  }
}

@Component({
  selector: 'tinymce',
  templateUrl: './tinymce.component.html',
  styleUrls: ['./tinymce.component.scss']
})
export class TinymceComponent {

  @Input() content: string;
  @Output() contentChange: EventEmitter<string> = new EventEmitter<string>();

  constructor(
    @Inject('TINYMCE_BASE_URL') private tinymceBaseUrl: string,
    @Inject('TINYMCE_SUFFIX') private tinymceSuffix: string
  ) {
    // Ensure TinyMCE is available
    if (typeof window !== 'undefined' && !window.tinymce) {
      console.warn('TinyMCE is not loaded. Make sure the script is included in index.html');
    }
  }

  config: RawEditorOptions = {
    id: 'tinymce-editor-' + Math.floor(Math.random() * 1000000),
    height: 'auto',
    // Explicitly disable cloud features and API key
    apiKey: null,
    // Disable API key validation
    license_key: '',
    menubar: 'file edit view insert format tools table help',
    menu: {
      file: { title: 'File', items: 'fullscreen preview | export print | deleteallconversations' },
      edit: { title: 'Edit', items: 'undo redo | cut copy paste pastetext | selectall | searchreplace' },
      view: {
        title: 'View',
        items: 'code | visualaid visualchars visualblocks | spellchecker | preview fullscreen | showcomments'
      },
      insert: {
        title: 'Insert',
        items:
            'link media addcomment pageembed inserttable | charmap emoticons hr | nonbreaking anchor tableofcontents | insertdatetime'
      },
      format: {
        title: 'Format',
        items:
            'bold italic underline strikethrough superscript subscript codeformat | styles blocks align | language | removeformat'
      },
      tools: { title: 'Tools', items: 'spellchecker spellcheckerlanguage | a11ycheck code wordcount' },
      table: { title: 'Table', items: 'inserttable | cell row column | advtablesort | tableprops deletetable' },
      help: { title: 'Help', items: 'help' }
    },
    plugins: [
      'autoresize',
      'preview',
      'importcss',
      'searchreplace',
      'autolink',
      'autosave',
      'save',
      'directionality',
      'code',
      'visualblocks',
      'visualchars',
      'fullscreen',
      'image',
      'link',
      'media',
      'template',
      'codesample',
      'table',
      'charmap',
      'pagebreak',
      'nonbreaking',
      'anchor',
      'insertdatetime',
      'advlist',
      'lists',
      'wordcount',
      'help',
      'charmap',
      'quickbars',
      'emoticons',
      'accordion'
    ],
    toolbar:
        'undo redo blocks blockquote | bold italic underline strikethrough removeformat | numlist bullist table | outdent indent | link appbloksUploadButton appbloksGalleryButton media | align charmap emoticons code fullscreen',
    // ' accordion accordionremove | ltr rtl'
    autosave_ask_before_unload: true,
    // autosave_interval: '30s',
    // autosave_prefix: '{path}{query}-{id}-',
    // autosave_restore_when_empty: false,
    // autosave_retention: '2m',
    image_advtab: true,
    importcss_append: true,
    image_caption: true,
    quickbars_insert_toolbar: false,
    // quickbars_selection_toolbar: 'bold italic | quicklink h2 h3 blockquote quickimage quicktable',
    noneditable_class: 'mceNonEditable',
    toolbar_mode: 'sliding',
    skin: 'oxide', // window.matchMedia('(prefers-color-scheme: dark)').matches ? 'oxide-dark' : 'oxide',
    content_css: 'default', // window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'default',
    content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:16px }',
    base_url: this.tinymceBaseUrl, // Root for resources
    suffix: this.tinymceSuffix, // Suffix to use when loading resources
    // Explicitly disable cloud features
    promotion: false,
    branding: false,
    // Disable cloud services
    cloud_channel: '',
    cloud_token: '',
    resize: true,
    max_height: 600,
    autoresize_bottom_margin: 15
  };

  changed(e: EventObj<any>) {
    console.log('changed', e.event.level);

    const filteredContent = e.event.level.content;

    this.contentChange.emit(filteredContent);

    console.log('saving content', filteredContent);
  }
}
